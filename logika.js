/**
 * Logika.gs — LOGIKA BISNIS MURNI (tanpa API Google). Satu sumber kebenaran.
 * Berkas ini disalin apa adanya ke frontend/logika.js (jalankan: bash build.sh),
 * sehingga server dan peramban menghitung dengan rumus yang SAMA.
 * Tanggal selalu teks 'YYYY-MM-DD'. Persen 0..100.
 */
var Logika = (function () {
  var EPS = 1e-9;
  function bulat(x, d) { var p = Math.pow(10, d == null ? 2 : d); return Math.round((x + 0) * p) / p; }
  function angka(x) { x = Number(x); return isFinite(x) ? x : 0; }

  // ---------- tanggal ----------
  function hari(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5) : null; }
  function teks(n) { var d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2); }
  function hariKeMinggu(n) { return ((new Date(n * 864e5).getUTCDay() + 6) % 7); } // 0 = Senin

  // ---------- supply ----------
  // VENDOR: ada harga material. OWNER: material kosong + KET memuat kata kunci. JASA: sisanya bila ada upah.
  function deteksiSupply(hm, hu, ket, kataKunci) {
    if (angka(hm) > 0) return 'VENDOR';
    var kk = String(kataKunci || 'Mat. GT').split(/[;,|]/).map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
    var k = String(ket || '').toLowerCase();
    for (var i = 0; i < kk.length; i++) if (k.indexOf(kk[i]) >= 0) return 'OWNER';
    return angka(hu) > 0 ? 'JASA' : 'TANPA_HARGA';
  }
  // Nilai RAB baris: VENDOR = qty x (material + jasa); OWNER/JASA = qty x jasa.
  function nilaiBaris(b) {
    var q = angka(b.qty), nm = b.supply === 'VENDOR' ? q * angka(b.hs_material) : 0, nj = q * angka(b.hs_jasa);
    return { nm: nm, nj: nj, nt: nm + nj };
  }
  function hitungBobot(baris) {
    var tot = 0, i, n;
    for (i = 0; i < baris.length; i++) { n = nilaiBaris(baris[i]); baris[i].nilai_material = n.nm; baris[i].nilai_jasa = n.nj; baris[i].nilai_total = n.nt; tot += n.nt; }
    for (i = 0; i < baris.length; i++) baris[i].bobot_persen = tot > 0 ? bulat(baris[i].nilai_total / tot * 100, 6) : 0;
    return tot;
  }

  // ---------- progres ----------
  function kumulatif(log) { // log: [[tgl, wbs_id, qty], ...] -> {wbs_id: qty}
    var c = {}; for (var i = 0; i < log.length; i++) c[log[i][1]] = (c[log[i][1]] || 0) + angka(log[i][2]); return c;
  }
  function pecahan(b, cum) { var q = angka(b.qty); return q > 0 ? Math.min(1, Math.max(0, (cum[b.id] || 0) / q)) : 0; }
  // Progres kelompok baris (bab/sub bab/item) dalam persen, tertimbang bobot.
  function progresKelompok(baris, cum) {
    var w = 0, s = 0; for (var i = 0; i < baris.length; i++) { w += angka(baris[i].bobot_persen); s += angka(baris[i].bobot_persen) * pecahan(baris[i], cum); }
    return w > 0 ? s / w * 100 : 0;
  }
  function kontribusi(baris, cum) { var s = 0; for (var i = 0; i < baris.length; i++) s += angka(baris[i].bobot_persen) * pecahan(baris[i], cum); return s; }

  // Alokasi kenaikan persen kelompok ke baris (sisa kontribusi). Hasil: [{id, qty}]. Galat bila target < saat ini.
  function alokasi(baris, cum, targetPersen) {
    var W = 0, s0 = 0, i, rem = [], R = 0;
    for (i = 0; i < baris.length; i++) { var w = angka(baris[i].bobot_persen), p = pecahan(baris[i], cum); W += w; s0 += w * p; rem.push(w * (1 - p)); R += w * (1 - p); }
    if (W <= 0) throw new Error('Bobot kelompok 0. Periksa harga pada BQ.');
    var f0 = s0 / W, f1 = Math.min(1, angka(targetPersen) / 100);
    if (f1 < f0 - 1e-6) { var e = new Error('Persen tidak boleh lebih kecil dari progres saat ini (' + bulat(f0 * 100, 2) + '%). Gunakan Koreksi.'); e.code = 'VALIDATION'; throw e; }
    var delta = (f1 - f0) * W, out = [];
    if (delta <= EPS || R <= EPS) return out;
    for (i = 0; i < baris.length; i++) {
      var wi = angka(baris[i].bobot_persen); if (wi <= 0 || rem[i] <= 0) continue;
      var dp = delta * (rem[i] / R) / wi, sisa = Math.max(0, angka(baris[i].qty) - (cum[baris[i].id] || 0));
      var q = Math.min(sisa, dp * angka(baris[i].qty)); q = bulat(q, 6);
      if (q > 0) out.push({ id: baris[i].id, qty: q });
    }
    return out;
  }
  function qtyDariPersen(b, cum, persenTarget) { // input persen per baris -> qty tambahan
    var q = angka(persenTarget) / 100 * angka(b.qty) - (cum[b.id] || 0);
    return bulat(Math.max(0, Math.min(q, angka(b.qty) - (cum[b.id] || 0))), 6);
  }

  // ---------- kurva S ----------
  function fraksiRencana(d, s, e, tipe) {
    if (s == null || e == null || d < s) return 0; if (d >= e) return 1;
    var x = (d - s + 1) / (e - s + 1); return tipe === 'S' ? x * x * (3 - 2 * x) : x;
  }
  /**
   * in: { babs:[{id,bobot,mulai,selesai,tipe}], baris:[{id,bobot,qty}], log:[[tgl,wbs_id,qty]], hariIni, mulaiProyek, selesaiProyek }
   * out: { mulai, n, rencana:[%], realisasi:[%|null], idxHariIni }
   */
  function hitungKurva(inp) {
    var babs = inp.babs || [], log = (inp.log || []).slice(), hari0 = hari(inp.hariIni), lo = null, hi = null, i, d;
    babs.forEach(function (b) { b._s = hari(b.mulai); b._e = hari(b.selesai); if (b._s != null) lo = lo == null ? b._s : Math.min(lo, b._s); if (b._e != null) hi = hi == null ? b._e : Math.max(hi, b._e); });
    var ps = hari(inp.mulaiProyek), pe = hari(inp.selesaiProyek);
    if (ps != null) lo = lo == null ? ps : Math.min(lo, ps); if (pe != null) hi = hi == null ? pe : Math.max(hi, pe);
    log.forEach(function (l) { var t = hari(l[0]); if (t != null) lo = lo == null ? t : Math.min(lo, t); });
    if (lo == null) lo = hari0;
    hi = Math.max(hi == null ? hari0 : hi, hari0 == null ? lo : hari0);
    var n = Math.min(3000, hi - lo + 1); if (n < 1) n = 1;
    var rencana = new Array(n), real = new Array(n), tambah = new Array(n);
    for (i = 0; i < n; i++) tambah[i] = 0;
    var info = {}; (inp.baris || []).forEach(function (b) { info[b.id] = b; });
    log.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
    var cum = {};
    log.forEach(function (l) {
      var b = info[l[1]], t = hari(l[0]); if (!b || t == null || angka(b.qty) <= 0) return;
      var idx = Math.min(n - 1, Math.max(0, t - lo)), q0 = cum[b.id] || 0, q1 = Math.min(angka(b.qty), q0 + angka(l[2]));
      cum[b.id] = q1; tambah[idx] += (q1 - q0) / angka(b.qty) * angka(b.bobot != null ? b.bobot : b.bobot_persen);
    });
    var acc = 0, idxHariIni = hari0 == null ? n - 1 : Math.min(n - 1, Math.max(0, hari0 - lo));
    for (i = 0; i < n; i++) {
      d = lo + i; var r = 0;
      for (var k = 0; k < babs.length; k++) r += angka(babs[k].bobot) * fraksiRencana(d, babs[k]._s, babs[k]._e, babs[k].tipe);
      rencana[i] = bulat(Math.min(100, r), 4); acc += tambah[i]; real[i] = i <= idxHariIni ? bulat(Math.min(100, acc), 4) : null;
    }
    return { mulai: teks(lo), n: n, rencana: rencana, realisasi: real, idxHariIni: idxHariIni };
  }
  // Agregasi ke skala H (harian) / M (mingguan, Senin-Minggu) / B (bulanan). Nilai kumulatif akhir periode.
  // Periode yang memuat hari ini menampilkan realisasi sampai hari ini (rencana tetap sampai akhir periode).
  function agregasi(k, skala) {
    var lo = hari(k.mulai), out = { label: [], tanggal: [], rencana: [], realisasi: [] }, awal = 0, nM = 0, i;
    for (i = 0; i < k.n; i++) {
      var d = lo + i, akhir = i === k.n - 1, tutup;
      if (skala === 'H') tutup = true; else if (skala === 'M') tutup = hariKeMinggu(d) === 6 || akhir; else tutup = new Date((d + 1) * 864e5).getUTCDate() === 1 || akhir;
      if (!tutup) continue;
      var z = i <= k.idxHariIni ? k.realisasi[i] : (k.idxHariIni >= awal ? k.realisasi[k.idxHariIni] : null);
      out.label.push(skala === 'H' ? teks(d) : skala === 'M' ? 'M' + (++nM) : teks(d).slice(0, 7)); out.tanggal.push(teks(d));
      out.rencana.push(k.rencana[i]); out.realisasi.push(z); awal = i + 1;
    }
    return out;
  }
  function status(dev, th) {
    th = th || {}; var c = angka(th.cepat == null ? 2 : th.cepat), w = angka(th.wajar == null ? -2 : th.wajar), t = angka(th.terlambat == null ? -5 : th.terlambat);
    return dev >= c ? 'LEBIH_CEPAT' : dev >= w ? 'SESUAI' : dev >= t ? 'TERLAMBAT' : 'KRITIS';
  }
  function ringkas(k, th) {
    var i = k.idxHariIni, rl = k.realisasi[i] == null ? 0 : k.realisasi[i], rc = k.rencana[i] == null ? 0 : k.rencana[i], dev = bulat(rl - rc, 2);
    return { realisasi: rl, rencana: rc, deviasi: dev, status: status(dev, th) };
  }
  return { bulat: bulat, angka: angka, hari: hari, teks: teks, deteksiSupply: deteksiSupply, nilaiBaris: nilaiBaris, hitungBobot: hitungBobot,
    kumulatif: kumulatif, pecahan: pecahan, progresKelompok: progresKelompok, kontribusi: kontribusi, alokasi: alokasi, qtyDariPersen: qtyDariPersen,
    fraksiRencana: fraksiRencana, hitungKurva: hitungKurva, agregasi: agregasi, status: status, ringkas: ringkas };
})();
