/**
 * bq-parser.js — Pembaca BQ Excel -> WBS (Kategori > Bab > Sub bab > Item > Baris) + validasi (E01-E09, W01-W08).
 * Berjalan di peramban (library SheetJS global XLSX) dan di Node (untuk uji). Tidak memanggil server.
 */
var BQ = (function () {
  var ROM = /^[IVX]+$/, KOLOM = ['no', 'uraian', 'size', 'sat', 'qty', 'hm', 'hu', 'km', 'ku', 'tot', 'ket'];
  var SATUAN_BAKU = ['bh', 'set', 'btg', 'kg', 'mtr', 'm', 'm2', 'm3', 'roll', 'join', 'titik', 'lbr', 'ls', 'unit', 'pcs', 'ttk', 'lot', 'pasang', 'buah', 'meter'];

  function uuid() { return (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }); }
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function low(s) { return norm(s).toLowerCase(); }
  function num(x) { if (typeof x === 'number' && isFinite(x)) return x; return null; }
  function huruf(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - m) / 26); } return s; }

  /** Baca sheet menjadi matriks nilai. */
  function matriks(ws) { return XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null, blankrows: true }); }

  /** Temukan blok BQ (kolom awal tiap judul BILL OF QUANTITY) dan kelompokkan menurut Bq No. */
  function deteksiBlok(M) {
    var mulai = {}, r, c, row;
    for (r = 0; r < M.length; r++) { row = M[r] || []; for (c = 0; c < row.length; c++) if (low(row[c]) === 'bill of quantity') { if (mulai[c] == null) mulai[c] = r; } }
    var blok = Object.keys(mulai).map(Number).sort(function (a, b) { return a - b; }).map(function (c0) {
      var t = mulai[c0], meta = {}; 
      for (var i = t + 1; i <= t + 6 && i < M.length; i++) {
        var lab = low((M[i] || [])[c0]), val = (M[i] || [])[c0 + 3];
        if (lab === 'proyek') meta.nama = norm(val); else if (lab === 'lokasi') meta.lokasi = norm(val); else if (lab === 'pemilik') meta.owner = norm(val); else if (/^bq no/.test(lab)) meta.bq_no = norm(val);
      }
      var akhir = t; for (r = t; r < M.length; r++) { var rr = M[r] || []; for (c = c0; c < c0 + 14; c++) if (rr[c] != null && norm(rr[c]) !== '') { akhir = r; break; } }
      return { c0: c0, baris0: t, baris1: akhir, meta: meta, kolomAwal: huruf(c0) };
    });
    var grup = {};
    blok.forEach(function (b) { var k = b.meta.bq_no || ('blok-' + b.kolomAwal); (grup[k] = grup[k] || { bq_no: k, meta: b.meta, blok: [] }).blok.push(b); });
    return Object.keys(grup).map(function (k) { return grup[k]; });
  }

  /** Petakan kolom dari baris judul. Mengembalikan {kol:{...}, hdr:barisJudulTerakhir} atau galat. */
  function petakan(M, b) {
    var h = -1, r, c0 = b.c0;
    for (r = b.baris0; r < Math.min(M.length, b.baris0 + 30); r++) if (low((M[r] || [])[c0]) === 'no') { h = r; break; }
    if (h < 0) return { galat: 'Judul kolom No tidak ditemukan di blok ' + b.kolomAwal + '.' };
    var row = M[h] || [], sub = M[h + 1] || [], k = {}, c;
    for (c = c0; c < c0 + 20; c++) {
      var t = low(row[c]);
      if (/^no\.?$/.test(t)) k.no = c; else if (/jenis pekerjaan|uraian/.test(t)) k.uraian = c; else if (/^size|ukuran|spesifikasi/.test(t)) k.size = c;
      else if (/^sat/.test(t)) k.sat = c; else if (/^qty|^vol/.test(t)) k.qty = c; else if (/harga satuan/.test(t)) { k.hm = c; k.hu = c + 1; }
      else if (/jumlah satuan/.test(t)) { k.km = c; k.ku = c + 1; } else if (/jumlah harga/.test(t)) k.tot = c; else if (/^ket/.test(t)) k.ket = c;
    }
    var gal = []; ['no', 'uraian', 'sat', 'qty', 'hm', 'hu'].forEach(function (n) { if (k[n] == null) gal.push(n); });
    if (k.hm != null && !(low(sub[k.hm]) === 'material' && low(sub[k.hu]) === 'upah')) gal.push('sub-judul MATERIAL/UPAH');
    if (gal.length) return { galat: 'Judul kolom wajib tidak ditemukan: ' + gal.join(', ') + '.' };
    return { kol: k, hdr: h + 1 };
  }

  /** Urai satu kelompok BQ (beberapa blok berurutan) menjadi WBS. opsi: {kataKunciOwner} */
  function urai(M, grup, opsi) {
    opsi = opsi || {}; var kata = opsi.kataKunciOwner || 'Mat. GT';
    var G = [], P = [], I = [], nodes = [], baris = [], scope = [], rekap = {}, sub = [], grand = null, hdrBerulang = 0, ignor = 0;
    var kat = null, bab = null, sb = null, item = null, urut = 0, cKat = 0, cBab = 0, cItem = 0, cBaris = 0, modeScope = false;
    var accBab = 0, accSejak = 0, nomorPernah = {};
    function node(tipe, parent, f) { var n = { id: uuid(), tipe: tipe, parent_id: parent ? parent.id : '', urut: ++urut, aktif: 1 }; for (var k in f) n[k] = f[k]; nodes.push(n); return n; }
    function E(kode, msg, rows, bab) { G.push({ kode: kode, pesan: msg, baris: rows || [], bab: bab || '' }); }
    function W(kode, msg, rows, bab) { P.push({ kode: kode, pesan: msg, baris: rows || [], bab: bab || '' }); }

    grup.blok.forEach(function (b) {
      var pm = petakan(M, b); if (pm.galat) { E('E01', pm.galat); return; }
      var k = pm.kol, c0 = b.c0;
      for (var r = pm.hdr + 1; r <= b.baris1; r++) {
        var row = M[r] || [], a = row[k.no], bt = row[k.uraian], d = row[c0 + 3], nr = r + 1;
        if (low(row[c0]) === 'bill of quantity') { hdrBerulang++; while (r < b.baris1 && !(low((M[r] || [])[k.hm]) === 'material')) r++; continue; }
        var dlow = low(d), blow = low(bt);
        if (dlow === 'sub total') { sub.push({ r: nr, tot: num(row[k.tot]), km: num(row[k.km]), ku: num(row[k.ku]), bab: bab ? bab.kode : '', sejakJudul: accSejak, sejakBab: accBab }); accSejak = 0; continue; }
        if (dlow === 'jumlah total') { grand = { r: nr, tot: num(row[k.tot]), km: num(row[k.km]), ku: num(row[k.ku]) }; continue; }
        if (/^total material$/.test(blow)) { rekap.material = num(row[k.tot]); continue; } if (/^total upah$/.test(blow)) { rekap.upah = num(row[k.tot]); continue; }
        if (/^jumlah total$/.test(blow)) { rekap.total = num(row[k.tot]); continue; } if (/^dibulatkan$/.test(blow)) { rekap.dibulatkan = num(row[k.tot]); continue; }
        if (/^scope of work/i.test(norm(bt))) { modeScope = true; continue; }
        var ada = false; for (var c = c0; c < c0 + 14; c++) if (row[c] != null && norm(row[c]) !== '') { ada = true; break; } if (!ada) continue;
        var qty = num(row[k.qty]), sat = norm(row[k.sat]), A = typeof a === 'string' ? norm(a) : a;
        var adaQtyHarga = qty != null || num(row[k.hm]) != null || num(row[k.hu]) != null;
        // KATEGORI
        if ((A == null || A === '') && typeof bt === 'string' && /^[A-Z][A-Z &\/\-]{2,}$/.test(norm(bt)) && !adaQtyHarga && !/^(DIBULATKAN|TOTAL|JUMLAH)/.test(norm(bt))) {
          modeScope = false; cKat++; cBab = 0; kat = node('KATEGORI', null, { kode: 'K' + cKat, uraian: norm(bt), kategori: norm(bt) }); bab = sb = item = null; continue;
        }
        // BAB
        if (typeof A === 'string' && ROM.test(A) && bt) {
          modeScope = false; if (!kat) kat = node('KATEGORI', null, { kode: 'K' + (++cKat), uraian: '-', kategori: '-' });
          cBab++; bab = node('BAB', kat, { kode: kat.kode + '.B' + cBab, no_asli: A, uraian: norm(bt), kategori: kat.uraian, bab: A, tgl_mulai: '', tgl_selesai: '', kurva_tipe: 'L' }); bab.bab_id = bab.id; sb = item = null; accBab = 0; accSejak = 0; nomorPernah = {}; continue;
        }
        if (modeScope) { if (bt) scope.push(norm(bt)); continue; }
        // SUB BAB
        if (typeof A === 'string' && /^[A-Z]$/.test(A) && bt && bab) { sb = node('SUBBAB', bab, { kode: bab.kode + '.' + A, no_asli: A, uraian: norm(bt), kategori: kat.uraian, bab: bab.bab, sub_bab: A, bab_id: bab.id }); item = null; accSejak = 0; continue; }
        if (!bab) { if (adaQtyHarga) E('E08', 'Baris pekerjaan di luar bab (tidak ada judul bab romawi di atasnya).', [nr]); else ignor++; continue; }
        var spekBaris = typeof bt === 'string' && /^\s*-/.test(bt) ? norm(bt).replace(/^-+\s*/, '') : '';
        // ITEM bernomor
        if (typeof A === 'number' && typeof bt === 'string' && !spekBaris) {
          var kn = (sb ? sb.kode : bab.kode) + '#' + A; if (nomorPernah[kn]) W('W01', 'Nomor item ' + A + ' muncul lebih dari sekali pada ' + (sb ? 'sub bab ' + sb.sub_bab : 'bab ' + bab.bab) + '.', [nr], bab.kode); nomorPernah[kn] = 1;
          cItem++; item = node('ITEM', sb || bab, { kode: (sb ? sb.kode : bab.kode) + '.' + cItem, no_asli: String(A), uraian: norm(bt), spesifikasi: '', kategori: kat.uraian, bab: bab.bab, sub_bab: sb ? sb.sub_bab : '', bab_id: bab.id }); cBaris = 0;
        } else if (!item && adaQtyHarga) {
          cItem++; item = node('ITEM', sb || bab, { kode: (sb ? sb.kode : bab.kode) + '.' + cItem, no_asli: '', uraian: spekBaris ? '(tanpa nama)' : norm(bt) || '(tanpa nama)', spesifikasi: '', kategori: kat.uraian, bab: bab.bab, sub_bab: sb ? sb.sub_bab : '', bab_id: bab.id }); cBaris = 0;
        }
        if (spekBaris && item) item.spesifikasi = item.spesifikasi ? item.spesifikasi + '; ' + spekBaris : spekBaris;
        if (!adaQtyHarga) { if (!spekBaris) ignor++; continue; }
        // BARIS pekerjaan
        var hm = num(row[k.hm]), hu = num(row[k.hu]), km = k.km != null ? num(row[k.km]) : null, ku = k.ku != null ? num(row[k.ku]) : null, tot = k.tot != null ? num(row[k.tot]) : null;
        var ket = k.ket != null ? norm(row[k.ket]) : '', size = k.size != null ? norm(row[k.size]) : '';
        var sup = Logika.deteksiSupply(hm, hu, ket, kata);
        cBaris++;
        var br = node('BARIS', item, { kode: item.kode + '.' + cBaris, uraian: item.uraian, spesifikasi: item.spesifikasi, size: size, satuan: sat, qty: qty == null ? 0 : qty, hs_material: hm || 0, hs_jasa: hu || 0, supply: sup, supply_sumber: 'AUTO', mode_input: 'QTY', ket: ket, baris_sumber: nr, kategori: kat.uraian, bab: bab.bab, sub_bab: sb ? sb.sub_bab : '', bab_id: bab.id });
        br._file = { km: km, ku: ku, tot: tot }; baris.push(br);
        var n = Logika.nilaiBaris(br); accBab += n.nt; accSejak += n.nt;
        // validasi baris
        if (qty == null) E('E02', 'Qty bukan angka pada baris ' + nr + ' (nilai: ' + (row[k.qty] == null ? 'kosong' : norm(row[k.qty])) + ').', [nr], bab.kode);
        else if (qty <= 0) E('E03', 'Qty nol atau negatif pada baris ' + nr + '.', [nr], bab.kode);
        if (!sat) E('E03', 'Satuan kosong pada baris ' + nr + '.', [nr], bab.kode); else if (SATUAN_BAKU.indexOf(sat.toLowerCase().replace(/\./g, '')) < 0) W('W04', 'Satuan tidak baku "' + sat + '" pada baris ' + nr + '.', [nr], bab.kode);
        [['hm', row[k.hm]], ['hu', row[k.hu]]].forEach(function (p) { if (p[1] != null && num(p[1]) == null && norm(p[1]) !== '') E('E02', 'Harga satuan bukan angka pada baris ' + nr + ' ("' + norm(p[1]) + '").', [nr], bab.kode); });
        if (num(row[k.hm]) < 0 || num(row[k.hu]) < 0) E('E03', 'Harga negatif pada baris ' + nr + '.', [nr], bab.kode);
        if (sup === 'TANPA_HARGA') E('E04', 'Baris ' + nr + ' (' + norm(item.uraian) + ') tidak memiliki harga satuan. Isi harga rinci, termasuk untuk Elektrik.', [nr], bab.kode);
        if (sup === 'JASA') W('W02', 'Baris ' + nr + ' tanpa harga material dan tanpa kata kunci Owner: dibaca jasa murni.', [nr], bab.kode);
        if (sup === 'VENDOR' && kata && ket.toLowerCase().indexOf(kata.toLowerCase()) >= 0) W('W03', 'Baris ' + nr + ': KET memuat kata kunci Owner tetapi harga material terisi (dibaca Vendor).', [nr], bab.kode);
        if (km != null && ku != null && tot != null && qty != null) {
          if (Math.abs(km - qty * (hm || 0)) > 1 || Math.abs(ku - qty * (hu || 0)) > 1 || Math.abs(tot - (km + ku)) > 1) E('E05', 'Hasil hitung baris ' + nr + ' tidak cocok (qty x harga atau material + upah ≠ jumlah).', [nr], bab.kode);
        }
      }
    });
    // validasi tingkat tabel
    var total = baris.reduce(function (s, b) { return s + Logika.nilaiBaris(b).nt; }, 0);
    sub.forEach(function (s) { if (s.tot != null && Math.abs(s.tot - s.sejakJudul) > 1 && Math.abs(s.tot - s.sejakBab) > 1) E('E06', 'Sub Total pada baris ' + s.r + ' (' + s.tot + ') tidak sama dengan jumlah baris di bawah judulnya.', [s.r], s.bab); });
    if (grand && grand.tot != null && Math.abs(grand.tot - total) > 1) E('E07', 'JUMLAH TOTAL di berkas (' + grand.tot + ') tidak sama dengan jumlah seluruh baris (' + Math.round(total * 100) / 100 + '). Pastikan semua bab masuk total.', [grand.r]);
    if (!grand) W('W07', 'Baris JUMLAH TOTAL tidak ditemukan; total tidak dapat dicocokkan dengan berkas.', []);
    if (!baris.length) E('E01', 'Tidak ada baris pekerjaan terbaca. Periksa blok dan judul kolom.');
    // bobot
    Logika.hitungBobot(baris);
    var babs = nodes.filter(function (n) { return n.tipe === 'BAB'; });
    babs.forEach(function (bb) {
      var bs = baris.filter(function (x) { return x.bab_id === bb.id; }), v = bs.reduce(function (s, x) { return s + x.nilai_total; }, 0);
      bb.nilai_total = v; bb.bobot_persen = total > 0 ? Logika.bulat(v / total * 100, 6) : 0; bb._n = bs.length;
      if (!bs.length) W('W07', 'Bab ' + bb.bab + ' (' + bb.uraian + ') tidak memiliki baris pekerjaan.', [], bb.kode);
      if (bb.bobot_persen > 25) W('W05', 'Bab ' + bb.bab + ' memegang ' + Logika.bulat(bb.bobot_persen, 2) + '% bobot. Pertimbangkan memecah menurut tahapan agar jadwal realistis.', [], bb.kode);
    });
    baris.forEach(function (x) { if (x.bobot_persen > 5) W('W05', 'Baris ' + x.baris_sumber + ' (' + x.uraian + ') memegang ' + Logika.bulat(x.bobot_persen, 2) + '% bobot. Pertimbangkan memecah menjadi tahapan terukur.', [x.baris_sumber], (babs.filter(function (q) { return q.id === x.bab_id; })[0] || {}).kode); });
    var dup = {}; baris.forEach(function (x) { var kk = x.parent_id + '|' + low(x.size) + '|' + x.qty + '|' + x.hs_material + '|' + x.hs_jasa; if (dup[kk]) W('W06', 'Baris ' + x.baris_sumber + ' identik (ukuran, qty, harga) dengan baris lain pada item yang sama (kemungkinan input ganda).', [x.baris_sumber], ''); dup[kk] = 1; });
    I.push({ kode: 'I01', pesan: 'Judul halaman berulang diabaikan: ' + hdrBerulang + ' kali.', baris: [] });
    if (rekap.dibulatkan != null) I.push({ kode: 'I02', pesan: 'Nilai DIBULATKAN di berkas: ' + rekap.dibulatkan + ' (bobot memakai nilai hasil hitung).', baris: [] });
    if (scope.length) I.push({ kode: 'I03', pesan: 'Scope of Work ditemukan (' + scope.length + ' butir) dan disimpan sebagai lingkup pekerjaan.', baris: [] });
    // ringkas per bab
    var ringkasBab = babs.map(function (bb) {
      var gal = G.filter(function (x) { return x.bab === bb.kode; }).length, war = P.filter(function (x) { return x.bab === bb.kode; }).length;
      return { kode: bb.kode, bab: bb.bab, uraian: bb.uraian, kategori: bb.kategori, baris: bb._n, nilai: bb.nilai_total, bobot: bb.bobot_persen, galat: gal, peringatan: war, status: gal ? 'GALAT' : war ? 'PERINGATAN' : 'OK' };
    });
    var sup = { OWNER: [0, 0], VENDOR: [0, 0], JASA: [0, 0], TANPA_HARGA: [0, 0] };
    baris.forEach(function (x) { sup[x.supply][0]++; sup[x.supply][1] += x.nilai_total; });
    return { meta: grup.meta, nodes: nodes.map(function (n) { delete n._file; delete n._n; return n; }), nBaris: baris.length, total: total, totalMaterial: baris.reduce(function (s, x) { return s + x.nilai_material; }, 0), totalUpah: baris.reduce(function (s, x) { return s + x.nilai_jasa; }, 0),
      dibulatkan: rekap.dibulatkan == null ? null : rekap.dibulatkan, scope: scope, galat: G, peringatan: P, info: I, ringkasBab: ringkasBab, supply: sup, diabaikan: ignor };
  }

  /** Titik masuk: berkas ArrayBuffer -> {grup:[...]} untuk dipilih pengguna. */
  function baca(buf) {
    var wb = XLSX.read(buf, { type: 'array', cellDates: false }), hasil = [];
    wb.SheetNames.forEach(function (nm) { var M = matriks(wb.Sheets[nm]); deteksiBlok(M).forEach(function (g) { g.sheet = nm; g.M = M; hasil.push(g); }); });
    return { grup: hasil };
  }
  return { baca: baca, urai: urai, deteksiBlok: deteksiBlok, matriks: matriks };
})();
if (typeof module !== 'undefined') module.exports = BQ;
