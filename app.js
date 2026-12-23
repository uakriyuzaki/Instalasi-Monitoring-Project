/* Instalasi Monitoring Project — PWA (SPA murni, tanpa framework). Modul: inti, tampilan, impor BQ. */
'use strict';
(function () {
  const VERSI_APP = '7.0.0';
  // ===================== util =====================
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = (x, d = 0) => Number(x || 0).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  const P = (x, d = 2) => N(x, d) + '%', RP = x => 'Rp ' + N(x, 0);
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const TGL = s => { if (!s) return '-'; const [y, m, d] = String(s).slice(0, 10).split('-'); return +d + ' ' + BLN[m - 1] + ' ' + y; };
  const hariLokal = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  const IC = {
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>', chart: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>', box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>', file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h8"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>', folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', eyeoff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>', plus: '<path d="M12 5v14M5 12h14"/>', check: '<polyline points="20 6 9 17 4 12"/>',
    alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>', clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>', logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>', trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>', cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'
  };
  const ic = n => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n] || ''}</svg>`;
  const ST = { LEBIH_CEPAT: ['Lebih cepat', 'ok', 'check'], SESUAI: ['Sesuai jadwal', 'ok', 'check'], TERLAMBAT: ['Terlambat', 'wr', 'alert'], KRITIS: ['Kritis', 'er', 'alert'] };
  const chipSt = s => { const x = ST[s] || ST.SESUAI; return `<span class="chip ${x[1]}">${ic(x[2]).replace('class="ic"', 'class="ic" style="width:14px;height:14px"')}${x[0]}</span>`; };
  const SUP = { VENDOR: ['Vendor', 'in'], OWNER: ['Owner', ''], JASA: ['Jasa', 'wr'] };
  const chipSup = s => `<span class="chip ${(SUP[s] || [])[1] || ''}">${(SUP[s] || [s])[0]}</span>`;

  // ===================== penyimpanan lokal (IndexedDB) =====================
  let _db, _gagal = false, _lambat = false; const _mem = {}, IDB_MS = 1200, tunggu_ = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
  // IndexedDB di iOS kadang tidak merespons saat aplikasi dibuka dingin dari layar utama. Buka ulang sampai 3 kali (1,2 detik per percobaan); bila tetap gagal, pakai memori agar aplikasi tidak macet.
  const idb = () => _db || (_db = new Promise((res, rej) => { let selesai = false, coba = 0;
    const gagal = e => { if (selesai) return; selesai = true; _gagal = true; _lambat = false; _db = null; setTimeout(() => { _gagal = false; }, 30000); rej(e); };
    const buka = () => { coba++; let r; try { r = indexedDB.open('imp', 1); } catch (e) { return gagal(e); }
      r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); if (!d.objectStoreNames.contains('q')) d.createObjectStore('q', { keyPath: 'id', autoIncrement: true }); };
      r.onsuccess = () => { if (selesai) { try { r.result.close(); } catch (e) { } return; } selesai = true; _lambat = false; res(r.result); };
      r.onerror = () => { if (coba >= 3) gagal(r.error); };
      setTimeout(() => { if (selesai) return; _lambat = true; if (coba < 3) buka(); else gagal(new Error('IndexedDB tidak merespons')); }, IDB_MS); };
    buka(); }));
  const tx = (st, mode, fn) => Promise.race([idb().then(d => new Promise(res => { const t = d.transaction(st, mode), s = t.objectStore(st); let out; const q = fn(s); if (q) q.onsuccess = () => { out = q.result; }; t.oncomplete = () => res(out); t.onerror = t.onabort = () => res(undefined); })).catch(() => undefined), tunggu_(6000, undefined)]);
  const kv = { get: k => _gagal || _lambat ? Promise.resolve(_mem[k]) : tx('kv', 'readonly', s => s.get(k)).then(v => v !== undefined ? v : _mem[k]), set: (k, v) => { if (_gagal || _lambat) { _mem[k] = v; return Promise.resolve(); } return tx('kv', 'readwrite', s => s.put(v, k)); }, del: k => { delete _mem[k]; return _gagal || _lambat ? Promise.resolve() : tx('kv', 'readwrite', s => s.delete(k)); }, kosong: () => { Object.keys(_mem).forEach(k => delete _mem[k]); return _gagal || _lambat ? Promise.resolve() : tx('kv', 'readwrite', s => s.clear()); } };
  const Q = { all: () => tx('q', 'readonly', s => s.getAll()).then(x => x || []), add: o => tx('q', 'readwrite', s => s.add(o)), put: o => tx('q', 'readwrite', s => s.put(o)), del: id => tx('q', 'readwrite', s => s.delete(id)) };

  // ===================== state =====================
  const S = { user: null, token: null, ingat: false, cfg: {}, proyek: [], pid: null, data: null, D: null, view: 'dashboard', skala: 'M', tab: {}, antrean: 0, sync: false, editing: false, prompt: null };
  const ROLE = { ADMIN: 'ADMIN', SE: 'SITE_ENGINEER', MON: 'MONITORING' };
  const admin = () => S.user && S.user.role === ROLE.ADMIN, bisaTulis = () => S.user && S.user.role !== ROLE.MON && S.proyekAktif() && S.proyekAktif().status !== 'ARSIP';
  S.proyekAktif = () => S.proyek.find(p => p.id === S.pid) || null;
  const th = () => ({ cepat: +S.cfg.TH_CEPAT || 2, wajar: +S.cfg.TH_WAJAR || -2, terlambat: +S.cfg.TH_TERLAMBAT || -5 });
  const simpanToken = () => { try { localStorage.removeItem('imp_t'); sessionStorage.removeItem('imp_t'); if (S.token) (S.ingat ? localStorage : sessionStorage).setItem('imp_t', S.token); localStorage.setItem('imp_g', S.ingat ? '1' : ''); } catch (e) { } };
  const bacaToken = () => { try { S.token = localStorage.getItem('imp_t') || sessionStorage.getItem('imp_t'); S.ingat = !!localStorage.getItem('imp_g'); } catch (e) { } };

  // ===================== API =====================
  async function api(action, payload, opt = {}) {
    const body = JSON.stringify({ action, payload: payload || {}, token: S.token });
    for (let a = 0; a < 3; a++) {
      let res, j;
      try { const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), opt.timeout || 45000); res = await fetch(window.GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, signal: ctl.signal, redirect: 'follow' }); clearTimeout(to); } catch (e) { const er = new Error('Tidak dapat terhubung ke server.'); er.offline = true; throw er; }
      try { j = await res.json(); } catch (e) { const er = new Error('Respons server tidak valid. Periksa GAS_URL dan deployment.'); er.offline = true; throw er; }
      if (j.tokenBaru) { S.token = j.tokenBaru; simpanToken(); }
      if (j.ok) return j.data;
      if (j.error.code === 'SERVER_BUSY' && a < 2) { await new Promise(r => setTimeout(r, 900 * (a + 1))); continue; }
      if (j.error.code === 'AUTH' && S.token && action !== 'auth.login') { keluar(true); }
      const er = new Error(j.error.message); er.code = j.error.code; throw er;
    }
  }

  // ===================== umpan balik =====================
  function toast(msg, tipe) { const t = document.createElement('div'); t.className = 'toast ' + (tipe || ''); t.textContent = msg; $('#toasts').appendChild(t); setTimeout(() => t.remove(), tipe === 'er' ? 6000 : 3500); }
  function modal(html, opt) { $('#modal-root').innerHTML = `<div class="mb${opt && opt.luar ? ' luar' : ''}" role="dialog" aria-modal="true"><div class="md">${html}</div></div>`; if (opt && opt.luar) { const mb = $('#modal-root .mb'); mb.addEventListener('click', e => { if (e.target === mb) tutup(); }); } // luar: ketuk area kosong menutup (Menu lainnya, info, berkas siap)
  const f = $('#modal-root input:not([type=hidden]),#modal-root select,#modal-root textarea,#modal-root button'); if (f) f.focus(); }
  const tutup = () => { $('#modal-root').innerHTML = ''; S.prompt = null; };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  const konfirmasi = (judul, teks, tombol, bahaya) => new Promise(res => { modal(`<h3>${esc(judul)}</h3><div>${teks}</div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-x="0">Batal</button><button class="btn ${bahaya ? 'dg' : 'pri'}" data-x="1">${esc(tombol || 'Lanjutkan')}</button></div>`); $$('#modal-root [data-x]').forEach(b => b.onclick = () => { tutup(); res(b.dataset.x === '1'); }); });
  const tanya = (judul, label, nilai) => new Promise(res => { modal(`<h3>${esc(judul)}</h3><div class="fl"><label for="tq">${esc(label)}</label><textarea id="tq">${esc(nilai || '')}</textarea></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-x="0">Batal</button><button class="btn pri" data-x="1">OK</button></div>`); $$('#modal-root [data-x]').forEach(b => b.onclick = () => { const v = $('#tq').value; tutup(); res(b.dataset.x === '1' ? v : null); }); });
  async function gagal(fn) { try { return await fn(); } catch (e) { toast(e.message || 'Terjadi kesalahan.', 'er'); return undefined; } }
  const LSP = {}; function loadScript(src) { return LSP[src] || ($('script[src="' + src + '"]') ? Promise.resolve() : (LSP[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { delete LSP[src]; s.remove(); rej(new Error('Gagal memuat ' + src + '. Periksa koneksi internet.')); }; document.head.appendChild(s); }))); }

  // ===================== data turunan (dihitung di perangkat: instan) =====================
  function subBaris(n) { const D = S.D; if (n.tipe === 'BAB') return D.barisByBab[n.id] || []; if (n.tipe === 'SUBBAB') return (D.barisByBab[n.bab_id] || []).filter(b => b.sub_bab === n.sub_bab); if (n.tipe === 'ITEM') return D.baris.filter(b => b.parent_id === n.id); return D.byId[n.id] ? [D.byId[n.id]] : []; }
  function turunan() {
    const d = S.data; if (!d) { S.D = null; return; }
    const D = { byId: {}, babs: [], baris: [], barisByBab: {}, items: {}, datang: {}, progBab: {}, rencBab: {}, bobotBab: {} };
    d.wbs.forEach(n => { D.byId[n.id] = n; if (n.tipe === 'BAB') D.babs.push(n); else if (n.tipe === 'BARIS') D.baris.push(n); });
    D.babs.sort((a, b) => a.urut - b.urut); D.baris.sort((a, b) => a.urut - b.urut);
    D.baris.forEach(b => { (D.barisByBab[b.bab_id] = D.barisByBab[b.bab_id] || []).push(b); (D.items[b.parent_id] = D.items[b.parent_id] || []).push(b); });
    D.cum = Logika.kumulatif(d.log); S.D = D;
    const hi = d.hari_ini || hariLokal();
    D.babs.forEach(b => { const bs = D.barisByBab[b.id] || []; D.bobotBab[b.id] = bs.reduce((s, x) => s + x.bobot_persen, 0); D.progBab[b.id] = Logika.progresKelompok(bs, D.cum); D.rencBab[b.id] = Logika.fraksiRencana(Logika.hari(hi), Logika.hari(b.tgl_mulai), Logika.hari(b.tgl_selesai), b.kurva_tipe) * 100; });
    d.material.forEach(m => { D.datang[m.wbs_id] = (D.datang[m.wbs_id] || 0) + m.qty; });
    D.kurva = D.baris.length ? Logika.hitungKurva({ babs: D.babs.map(b => ({ id: b.id, bobot: D.bobotBab[b.id], mulai: b.tgl_mulai, selesai: b.tgl_selesai, tipe: b.kurva_tipe || 'L' })), baris: D.baris, log: d.log, hariIni: hi, mulaiProyek: d.proyek.tgl_mulai, selesaiProyek: d.proyek.tgl_selesai }) : null;
    D.ringkas = D.kurva ? Logika.ringkas(D.kurva, th()) : null;
  }
  function lokalProgres(p) { // penerapan optimistik (sama dengan hitungan server)
    const D = S.D; (p.items || []).forEach(it => { const n = D.byId[it.ref]; if (!n) return; let al; try { al = n.tipe === 'BARIS' ? [{ id: n.id, qty: it.persen != null && it.persen !== '' ? Logika.qtyDariPersen(n, D.cum, it.persen) : +it.qty }] : Logika.alokasi(subBaris(n), D.cum, it.persen); } catch (e) { return; } al.forEach(a => { if (a.qty > 0) { S.data.log.push([p.tanggal, a.id, a.qty]); D.cum[a.id] = (D.cum[a.id] || 0) + a.qty; } }); });
    turunan();
  }
  async function terapkanAntrean() { const q = await Q.all(); S.antrean = q.filter(x => x.uid === (S.user && S.user.id)).length; q.filter(x => x.uid === (S.user && S.user.id) && x.pid === S.pid && !x.galat && x.action === 'progres.simpan').forEach(x => lokalProgres(x.payload)); updSync(); }

  // ===================== muat proyek / sinkron =====================
  async function muatProyek(pid, paksa) {
    if (!pid) return; const ganti = S.pid !== pid || !S.data; S.pid = pid; try { localStorage.setItem('imp_pid', pid); } catch (e) { }
    const cache = await kv.get('b:' + pid);
    if (ganti && cache) { S.data = cache; turunan(); await terapkanAntrean(); render(); } else if (ganti) { S.data = null; S.D = null; render(); }
    if (!navigator.onLine) return;
    S.sync = true; updSync();
    try {
      const r = await api('proyek.muat', { id: pid, v: cache && !paksa ? cache.v : undefined });
      if (!r.sama) { S.data = r; kv.set('b:' + pid, r); } else if (!S.data && cache) S.data = cache;
      turunan(); await terapkanAntrean(); renderSoft();
    } catch (e) { if (!e.offline) toast(e.message, 'er'); } finally { S.sync = false; updSync(); }
  }
  async function kirim(action, payload, label, lokal) {
    if (lokal) lokal();
    const antri = async () => { await Q.add({ action, payload, label, pid: S.pid, uid: S.user.id, waktu: Date.now() }); await terapkanAntrean(); toast('Offline: tersimpan di perangkat, dikirim otomatis saat online.', 'wr'); return { antri: true }; };
    if (!navigator.onLine) { const r = await antri(); render(); return r; }
    try { const r = await api(action, payload); await muatProyek(S.pid, true); return r; }
    catch (e) { if (e.offline) { const r = await antri(); render(); return r; } await muatProyek(S.pid, true); throw e; }
  }
  let mengirim = false;
  async function flushAntrean() {
    if (mengirim || !navigator.onLine || !S.token) return; mengirim = true; let ada = false;
    try { for (const it of await Q.all()) { if (it.galat || it.uid !== S.user.id) continue; try { await api(it.action, it.payload); await Q.del(it.id); ada = true; } catch (e) { if (e.offline) break; it.galat = e.message; await Q.put(it); toast('Satu data antrean ditolak server: ' + e.message, 'er'); } } }
    finally { mengirim = false; const q = (await Q.all()).filter(x => x.uid === S.user.id); S.antrean = q.length; updSync(); if (ada && S.pid) muatProyek(S.pid, true); }
  }
  function updSync() { const el = $('#sync'); if (!el) return; const off = !navigator.onLine; el.className = 'chip sync ' + (off ? 'wr' : S.sync ? 'in' : 'ok'); el.innerHTML = off ? 'Offline' + (S.antrean ? ' (' + S.antrean + ' antrean)' : '') : S.sync ? 'Menyinkronkan' : S.antrean ? 'Antrean ' + S.antrean : 'Online'; }

  // ===================== grafik Kurva S (SVG murni) =====================
  function chartSVG(a, id, h) {
    const W = 720, H = h || 280, L = 46, R = 14, T = 14, B = 30, n = a.label.length, x = i => L + (n < 2 ? 0 : (W - L - R) * i / (n - 1)), y = v => T + (H - T - B) * (1 - v / 100);
    const path = arr => { let d = '', pen = false; arr.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); pen = true; }); return d; };
    let last = -1; a.realisasi.forEach((v, i) => { if (v != null) last = i; });
    const grid = [0, 25, 50, 75, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--bd)"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--tx2)" font-family="Fira Code,monospace">${v}%</text>`).join('');
    const stp = Math.max(1, Math.ceil(n / 7)), xl = a.label.map((l, i) => (i % stp === 0 || i === n - 1) && (n - 1 - i >= stp * 0.6 || i === n - 1) ? `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--tx2)" font-family="Fira Code,monospace">${esc(l.length > 8 ? l.slice(5) : l)}</text>` : '').join('');
    let area = ''; if (last > 0) { const up = a.rencana.slice(0, last + 1).map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' '), dn = a.realisasi.slice(0, last + 1).map((v, i) => x(i).toFixed(1) + ',' + y(v == null ? 0 : v).toFixed(1)).reverse().join(' '); area = `<polygon points="${up} ${dn}" fill="var(--wrbg)"/>`; }
    const hv = last >= 0 ? `<line x1="${x(last)}" x2="${x(last)}" y1="${T}" y2="${H - B}" stroke="var(--tx)" stroke-dasharray="2 4"/><text x="${x(last)}" y="${T - 3}" text-anchor="${last > n * 0.8 ? 'end' : 'start'}" font-size="11" fill="var(--tx)">Hari ini</text>` : '';
    return `<div class="chart" id="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kurva S: rencana (garis putus-putus) dan realisasi (garis tebal)"><title>Kurva S</title>${grid}${xl}${area}${hv}<path d="${path(a.rencana)}" fill="none" stroke="var(--slate)" stroke-width="2" stroke-dasharray="6 5"/><path d="${path(a.realisasi)}" fill="none" stroke="var(--sage)" stroke-width="3.5" stroke-linejoin="round"/>${last >= 0 ? `<circle cx="${x(last)}" cy="${y(a.realisasi[last])}" r="5" fill="var(--sage)"/>` : ''}<line class="cur" y1="${T}" y2="${H - B}" stroke="var(--slate)" opacity="0"/></svg><div class="tip hide"></div></div>`;
  }
  function pasangTip(id, a) {
    const box = $('#' + id); if (!box) return; const svg = $('svg', box), tip = $('.tip', box), cur = $('.cur', svg), n = a.label.length, W = 720, L = 46, R = 14;
    const mv = ev => { const r = svg.getBoundingClientRect(), px = ev.clientX - r.left, i = Math.max(0, Math.min(n - 1, Math.round(((px / r.width * W) - L) / (W - L - R) * (n - 1)))), rl = a.realisasi[i], rc = a.rencana[i];
      tip.innerHTML = `${esc(a.tanggal ? TGL(a.tanggal[i]) : a.label[i])}<br>Rencana ${P(rc)}<br>Realisasi ${rl == null ? '-' : P(rl)}${rl == null ? '' : '<br>Deviasi ' + N(rl - rc, 2) + ' pp'}`; tip.classList.remove('hide');
      const cx = (L + (W - L - R) * (n < 2 ? 0 : i / (n - 1))) / W * r.width; tip.style.left = Math.max(70, Math.min(r.width - 70, cx)) + 'px'; tip.style.top = '40px'; cur.setAttribute('x1', L + (W - L - R) * (n < 2 ? 0 : i / (n - 1))); cur.setAttribute('x2', L + (W - L - R) * (n < 2 ? 0 : i / (n - 1))); cur.setAttribute('opacity', '.6'); };
    svg.addEventListener('pointermove', mv); svg.addEventListener('pointerdown', mv); svg.addEventListener('pointerleave', () => { tip.classList.add('hide'); cur.setAttribute('opacity', '0'); });
  }
  const legenda = () => '<div class="lg"><span><i class="d"></i>Rencana</span><span><i></i>Realisasi</span></div>';
  const segSkala = () => `<div class="seg" role="group" aria-label="Skala waktu">${[['H', 'Harian'], ['M', 'Mingguan'], ['B', 'Bulanan']].map(([k, l]) => `<button data-a="skala" data-v="${k}" class="${S.skala === k ? 'on' : ''}" aria-pressed="${S.skala === k}">${l}</button>`).join('')}</div>`;

  // ===================== kerangka & navigasi =====================
  const MENU = [['dashboard', 'Dashboard', 'grid', [1, 1, 1]], ['kurva', 'Kurva S', 'chart', [1, 1, 1]], ['input', 'Input Progres', 'edit', [1, 1, 0]], ['material', 'Material', 'box', [1, 1, 1]], ['laporan', 'Laporan Mingguan', 'file', [1, 1, 1]], ['bq', 'BQ dan Jadwal', 'folder', [1, 1, 0]], ['portofolio', 'Semua Proyek', 'grid', [1, 1, 1]], ['proyek', 'Kelola Proyek', 'gear', [1, 0, 0]], ['pengguna', 'Pengguna', 'users', [1, 0, 0]], ['pengaturan', 'Pengaturan dan Audit', 'gear', [1, 0, 0]]];
  const ri = () => ({ ADMIN: 0, SITE_ENGINEER: 1, MONITORING: 2 }[S.user.role]);
  const menuUser = () => MENU.filter(m => m[3][ri()]);
  const BOTTOM = () => S.user.role === ROLE.MON ? ['dashboard', 'kurva', 'material', 'laporan'] : ['dashboard', 'input', 'material', 'kurva'];
  function shell() {
    const m = menuUser(), nm = S.cfg.NAMA_APLIKASI || 'Instalasi Monitoring Project';
    $('#app').innerHTML = `<div class="shell"><aside class="side" aria-label="Menu utama"><div class="brand"><div class="logo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"><polyline points="3 19 9 12 13 15 21 5"/></svg></div><div><div class="h" style="font-family:var(--fh);font-weight:700;font-size:15px;line-height:1.2">${esc(nm)}</div><div class="cap" style="font-size:10px">Kendali proyek</div></div></div>${m.map(x => `<button class="nv" data-a="go" data-v="${x[0]}" id="nv-${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<div class="sp"></div><div class="card" style="padding:12px;background:var(--chip);box-shadow:none"><div style="font-weight:500;font-size:14px">${esc(S.user.nama)}</div><div class="sub sm">${({ ADMIN: 'Admin', SITE_ENGINEER: 'Site Engineer', MONITORING: 'Monitoring' })[S.user.role]}</div><div class="row" style="margin-top:8px"><button class="btn sm" data-a="akun">Akun</button><button class="btn sm gh" data-a="keluar">${ic('logout')}Keluar</button></div></div></aside>
      <div class="main"><header class="top"><select id="sel-proyek" aria-label="Pilih proyek" style="max-width:320px;min-height:40px"></select><div class="sp"></div><span id="sync" class="chip sync ok" role="button" tabindex="0" data-a="antrean" title="Status sinkronisasi">Online</span><button class="btn sm gh hide" id="btn-pasang" data-a="pasang" aria-label="Pasang aplikasi">${ic('download')}<span class="pt">Pasang</span></button><button class="btn sm gh" data-a="tema" aria-label="Ganti tema">${ic('moon')}</button><button class="btn sm gh" data-a="akun" aria-label="Akun" style="display:none">${ic('users')}</button></header><main class="view" id="view" tabindex="-1"></main></div></div>
      <nav class="bottom" aria-label="Menu">${BOTTOM().map(k => { const x = MENU.find(q => q[0] === k); return `<button data-a="go" data-v="${k}" id="bn-${k}">${ic(x[2])}${x[1].split(' ')[0]}</button>`; }).join('')}<button data-a="lainnya" id="bn-lain">${ic('more')}Lainnya</button></nav>`;
    isiProyek(); updSync(); segarkanPasang();
  }
  function isiProyek() { const s = $('#sel-proyek'); if (!s) return; s.innerHTML = S.proyek.length ? S.proyek.map(p => `<option value="${p.id}" ${p.id === S.pid ? 'selected' : ''}>${esc(p.nama)}${p.status === 'ARSIP' ? ' (arsip)' : ''}</option>`).join('') : '<option>Belum ada proyek</option>'; s.onchange = () => { muatProyek(s.value, true); }; }
  function setNav() { $$('.nv,.bottom button').forEach(b => b.classList.remove('on')); const a = $('#nv-' + S.view), b = $('#bn-' + S.view); if (a) a.classList.add('on'); if (b) b.classList.add('on'); else if ($('#bn-lain') && !BOTTOM().includes(S.view)) $('#bn-lain').classList.add('on'); }
  function go(v, scroll) { if (!MENU.find(m => m[0] === v && m[3][ri()])) v = 'dashboard'; S.view = v; if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); render(); if (scroll !== false) window.scrollTo(0, 0); }
  function render() { if (!S.user) return; const f = V[S.view] || V.dashboard; S.editing = false; const v = $('#view'); if (!v) return; v.innerHTML = f(); const p = AFTER[S.view]; if (p) p(); setNav(); if (S.view === 'laporan' || S.view === 'material') siapEkspor(); }
  function renderSoft() { isiProyek(); if (!S.editing && ['dashboard', 'kurva', 'laporan', 'portofolio'].includes(S.view)) render(); else if (S.view === 'material' || S.view === 'input') { if (!S.editing) render(); } }

  // ===================== auth =====================
  const V = {}, AFTER = {}, A = {}, I = {};
  const lastPid = () => { try { return localStorage.getItem('imp_pid') || undefined; } catch (e) { return undefined; } };
  const tentukanView = () => { const a = (location.hash || '').slice(1); return a && menuUser().find(m => m[0] === a) ? a : 'dashboard'; };
  const infoDaftar = () => { try { return JSON.parse(localStorage.getItem('imp_info') || 'null') || { daftar: 'BUKA', kode: false }; } catch (e) { return { daftar: 'BUKA', kode: false }; } };
  function pesanLogin(teks, tipe) { const m = $('#lg-msg'); if (!m) return; m.className = 'chip ' + (tipe || 'er'); m.textContent = teks; m.style.display = teks ? 'flex' : 'none'; }
  function terapkanInfo(info) { const v = $('#ver'); if (v) v.innerHTML = `Aplikasi V${VERSI_APP} · Server ${info.versi ? 'V' + esc(info.versi) : '<b style="color:var(--wr)">lama (perbarui Kode.gs)</b>'}`; const d = $('#lnk-daftar'), k = $('#fl-kode'), n = $('#ket-daftar'); if (d) d.style.display = info.daftar === 'TUTUP' ? 'none' : ''; if (k) k.style.display = info.kode ? '' : 'none'; if (n) n.textContent = info.daftar === 'TUTUP' ? 'Pendaftaran mandiri sedang ditutup. Minta Admin membuatkan akun Monitoring.' : info.daftar === 'SETUJU' ? 'Akun baru perlu disetujui Admin sebelum dapat masuk.' : 'Pendaftaran langsung aktif.'; }
  function tampilLogin(pesan, o) {
    o = o || {}; let portal = o.portal; if (!portal) { try { portal = localStorage.getItem('imp_portal'); } catch (e) { } } portal = portal === 'monitoring' ? 'monitoring' : 'staf';
    const mode = o.mode === 'lupa' ? 'lupa' : portal === 'monitoring' && o.mode === 'daftar' ? 'daftar' : 'masuk', nm = S.cfg.NAMA_APLIKASI || 'Instalasi Monitoring Project'; try { localStorage.setItem('imp_portal', portal); } catch (e) { }
    const tab = (k, l) => `<button role="tab" type="button" aria-selected="${portal === k}" class="${portal === k ? 'on' : ''}" data-a="portal" data-v="${k}" style="flex:1">${l}</button>`;
    const alat = '<div class="fl"><label for="LU">Username atau email</label><input id="LU" autocomplete="username" autocapitalize="off" required></div><div class="fl"><label for="LP">Sandi</label><input id="LP" type="password" autocomplete="current-password" required></div><button type="button" class="lnk" data-a="lupa">Lupa sandi?</button><label class="row sm"><input type="checkbox" id="LI"> Ingat saya di perangkat ini (7 hari)</label><button class="btn pri" id="LB" type="submit">Masuk</button>';
    let form;
    if (mode === 'lupa') form = o.langkah === 'kode'
      ? `<form id="f-reset" class="col" autocomplete="off"><h3>Masukkan kode</h3><div class="sub sm">Periksa kotak masuk email pemulihan akun Anda, termasuk folder spam. Kode berlaku 15 menit.</div><div class="fl"><label for="rs-u">Username atau email akun</label><input id="rs-u" autocomplete="username" autocapitalize="off" required value="${esc(o.u || '')}"></div><div class="fl"><label for="rs-k">Kode 6 digit</label><input id="rs-k" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></div><div class="fl"><label for="rs-b">Sandi baru (minimal 8 karakter)</label><input id="rs-b" type="password" autocomplete="new-password" required minlength="8"></div><div class="fl"><label for="rs-b2">Ulangi sandi baru</label><input id="rs-b2" type="password" autocomplete="new-password" required></div><button class="btn pri" id="rs-ok" type="submit">Ubah sandi</button><button type="button" class="btn" id="rs-ulang" data-a="kirim-ulang" disabled>Kirim ulang kode</button><button type="button" class="btn gh" data-a="kembali">Kembali masuk</button></form>`
      : `<form id="f-lupa" class="col" autocomplete="on"><h3>Lupa sandi</h3><div class="sub sm">Masukkan username atau email akun Anda. Kode 6 digit dikirim ke email pemulihan akun tersebut.</div><div class="fl"><label for="rk-u">Username atau email</label><input id="rk-u" autocomplete="username" autocapitalize="off" required value="${esc(o.u || '')}"></div><button class="btn pri" id="rk-b" type="submit">Kirim kode</button><button type="button" class="btn" data-a="kode-ada">Saya sudah punya kode</button><button type="button" class="btn gh" data-a="kembali">Kembali masuk</button><div class="sub sm">Akun belum punya email pemulihan? Hubungi Admin untuk mengatur ulang sandi.</div></form>`;
    else if (portal === 'staf') form = `<form id="f-login" class="col" autocomplete="on">${alat.replace(/LU/g, 'lu').replace(/LP/g, 'lp').replace(/LI/g, 'li').replace(/LB/g, 'lb')}<div class="sub sm">Akun dibuat oleh Admin. Admin atau Site Engineer dikenali otomatis dari akun Anda.</div></form>`;
    else if (mode === 'masuk') form = `<form id="f-login-mon" class="col" autocomplete="on">${alat.replace(/LU/g, 'mu').replace(/LP/g, 'mp').replace(/LI/g, 'mi').replace(/LB/g, 'mb')}<div class="sub sm">Portal Monitoring: hanya melihat progres proyek.</div><button type="button" class="btn" id="lnk-daftar" data-a="mode" data-v="daftar">Belum punya akun? Daftar sebagai Monitoring</button><div class="sub sm" id="ket-daftar"></div></form>`;
    else form = `<form id="f-daftar" class="col" autocomplete="on"><h3>Daftar sebagai Monitoring</h3><div class="fl"><label for="dn">Nama lengkap</label><input id="dn" autocomplete="name" required></div><div class="fl"><label for="dm">Email atau username</label><input id="dm" autocomplete="email" autocapitalize="off" required><span class="hint">Dipakai untuk masuk.</span></div><div class="fl"><label for="di">Instansi atau perusahaan (opsional)</label><input id="di" autocomplete="organization"></div><div class="fl" id="fl-kode" style="display:none"><label for="dk">Kode pendaftaran</label><input id="dk" autocomplete="off"><span class="hint">Minta kode kepada Admin proyek.</span></div><div class="fl"><label for="dp">Sandi (minimal 8 karakter)</label><input id="dp" type="password" autocomplete="new-password" required minlength="8"></div><div class="fl"><label for="dp2">Ulangi sandi</label><input id="dp2" type="password" autocomplete="new-password" required></div><label class="row sm"><input type="checkbox" id="dg"> Ingat saya di perangkat ini (7 hari)</label><button class="btn pri" id="db" type="submit">Daftar dan masuk</button><div class="sub sm" id="ket-daftar"></div><button type="button" class="btn gh" data-a="mode" data-v="masuk">Sudah punya akun? Masuk</button></form>`;
    $('#app').innerHTML = `<div class="login"><div class="card col" style="gap:14px"><div class="row"><div class="logo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"><polyline points="3 19 9 12 13 15 21 5"/></svg></div><div><h2>${esc(nm)}</h2><div class="sub">Pilih jenis akses</div></div></div><div class="seg" role="tablist" aria-label="Jenis akses" style="display:flex">${tab('staf', 'Site Engineer / Admin')}${tab('monitoring', 'Monitoring')}</div><div id="lg-msg" role="alert" class="chip er" style="display:none;text-transform:none;white-space:normal;justify-content:flex-start"></div>${form}${window.GAS_URL.indexOf('GANTI_DENGAN') >= 0 ? '<div class="sub sm"><b style="color:var(--er)">GAS_URL belum diisi di config.js.</b></div>' : ''}${kartuPasang()}<div class="sub sm tc mut" id="ver">Aplikasi V${VERSI_APP}</div></div></div>`;
    if (pesan) pesanLogin(pesan, 'er'); if (o.sukses) pesanLogin(o.sukses, 'ok'); terapkanInfo(infoDaftar());
    const f1 = $('#f-login'), f2 = $('#f-login-mon'), f3 = $('#f-daftar');
    const f4 = $('#f-lupa'), f5 = $('#f-reset'); if (f4) f4.onsubmit = e => { e.preventDefault(); prosesLupa($('#rk-b')); }; if (f5) { f5.onsubmit = e => { e.preventDefault(); prosesReset($('#rs-ok')); }; mulaiJeda(o.jeda || 0); }
    if (o.u && !f4 && !f5) { const iu = $('#lu') || $('#mu'); if (iu) iu.value = o.u; }
    if (f1) f1.onsubmit = e => { e.preventDefault(); prosesLogin('staf', $('#lu').value, $('#lp').value, $('#li').checked, $('#lb')); };
    if (f2) f2.onsubmit = e => { e.preventDefault(); prosesLogin('monitoring', $('#mu').value, $('#mp').value, $('#mi').checked, $('#mb')); };
    if (f3) f3.onsubmit = e => { e.preventDefault(); prosesDaftar($('#db')); };
    const fokus = $('#lu') || $('#mu') || $('#dn') || $('#rk-u') || ($('#rs-u') && !$('#rs-u').value ? $('#rs-u') : $('#rs-k')); if (fokus) setTimeout(() => fokus.focus(), 30);
    api('auth.info').then(i => { try { localStorage.setItem('imp_info', JSON.stringify(i)); } catch (e) { } terapkanInfo(i); }).catch(() => { }); // sekaligus memanaskan server
  }
  A.lupa = () => { const iu = $('#lu') || $('#mu'); tampilLogin('', { mode: 'lupa', langkah: 'minta', u: iu ? iu.value.trim() : '' }); };
  A.kembali = () => { const iu = $('#rk-u') || $('#rs-u'); tampilLogin('', { u: iu ? iu.value.trim() : '' }); };
  A['kode-ada'] = () => { const iu = $('#rk-u'); tampilLogin('', { mode: 'lupa', langkah: 'kode', u: iu ? iu.value.trim() : '' }); };
  let jedaT = 0;
  function mulaiJeda(d) { clearTimeout(jedaT); const b = $('#rs-ulang'); if (!b) return; if (d <= 0) { b.disabled = false; b.textContent = 'Kirim ulang kode'; return; } b.disabled = true; b.textContent = `Kirim ulang kode (${d})`; jedaT = setTimeout(() => mulaiJeda(d - 1), 1000); }
  async function prosesLupa(btn) {
    const u = $('#rk-u').value.trim(); if (!u) return pesanLogin('Isi username atau email akun Anda.', 'er');
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Mengirim...';
    try { await api('auth.lupa', { u }); tampilLogin('', { mode: 'lupa', langkah: 'kode', u, jeda: 60, sukses: 'Jika akun terdaftar dan punya email pemulihan, kode sudah dikirim.' }); } catch (er) { btn.disabled = false; btn.textContent = t; pesanLogin(er.message, 'er'); }
  }
  A['kirim-ulang'] = async el => {
    const u = $('#rs-u').value.trim(); if (!u) return pesanLogin('Isi username atau email akun Anda.', 'er'); el.disabled = true; el.textContent = 'Mengirim...';
    try { await api('auth.lupa', { u }); pesanLogin('Kode baru dikirim jika akun terdaftar dan punya email pemulihan.', 'ok'); mulaiJeda(60); } catch (er) { pesanLogin(er.message, 'er'); mulaiJeda(er.message.indexOf('60 detik') >= 0 ? 30 : 0); }
  };
  async function prosesReset(btn) {
    const u = $('#rs-u').value.trim(), kode = $('#rs-k').value.replace(/\s/g, ''), b1 = $('#rs-b').value;
    if (!u) return pesanLogin('Isi username atau email akun Anda.', 'er'); if (!/^\d{6}$/.test(kode)) return pesanLogin('Kode terdiri dari 6 angka.', 'er');
    if (b1.length < 8) return pesanLogin('Sandi baru minimal 8 karakter.', 'er'); if (b1 !== $('#rs-b2').value) return pesanLogin('Pengulangan sandi tidak sama.', 'er');
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Menyimpan...';
    try { const r = await api('auth.reset', { u, kode, baru: b1 }); try { localStorage.removeItem('imp_t'); sessionStorage.removeItem('imp_t'); } catch (e) { } S.token = null;
      tampilLogin('', { portal: r.role === 'MONITORING' ? 'monitoring' : 'staf', u: r.username, sukses: 'Sandi berhasil diubah. Silakan masuk dengan sandi baru.' }); } catch (er) { btn.disabled = false; btn.textContent = t; pesanLogin(er.message, 'er'); }
  }
  A.portal = el => tampilLogin('', { portal: el.dataset.v }); A.mode = el => tampilLogin('', { portal: 'monitoring', mode: el.dataset.v });
  async function prosesLogin(portal, u, p, ingat, btn) {
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Memeriksa...';
    try { S.ingat = ingat; await setelahMasuk(await api('auth.login', { u, p, ingat, portal, pid: lastPid() })); } catch (er) { btn.disabled = false; btn.textContent = t; pesanLogin(er.message, 'er'); }
  }
  async function prosesDaftar(btn) {
    const g = id => ($('#' + id) ? $('#' + id).value.trim() : ''), sandi = $('#dp').value;
    if (sandi.length < 8) return pesanLogin('Sandi minimal 8 karakter.', 'er'); if (sandi !== $('#dp2').value) return pesanLogin('Pengulangan sandi tidak sama.', 'er');
    const t = btn.textContent; btn.disabled = true; btn.textContent = 'Mendaftar...';
    try { const ingat = $('#dg').checked, r = await api('auth.register', { nama: g('dn'), u: g('dm').toLowerCase(), instansi: g('di'), kode: g('dk'), sandi, ingat, pid: lastPid() });
      if (r.menunggu) return tampilLogin('', { portal: 'monitoring', mode: 'masuk', sukses: 'Pendaftaran berhasil. Akun Anda menunggu persetujuan Admin; Anda dapat masuk setelah disetujui.' });
      S.ingat = ingat; await setelahMasuk(r); } catch (er) { btn.disabled = false; btn.textContent = t; pesanLogin(er.message, 'er'); }
  }
  async function setelahMasuk(r) { // satu panggilan server: sesi + daftar proyek + data proyek pertama
    S.token = r.token; simpanToken(); terapkanBoot(r.boot); kv.set('boot', r.boot);
    if (r.muat) { S.pid = r.muat.proyek.id; S.data = r.muat; kv.set('b:' + S.pid, r.muat); try { localStorage.setItem('imp_pid', S.pid); } catch (e) { } turunan(); }
    S.view = tentukanView(); shell(); if (r.muat) await terapkanAntrean(); else await pilihAwal(); render(); flushAntrean();
  }
  async function mulai(dariCache) {
    let b = dariCache ? await Promise.race([kv.get('boot'), tunggu_(1500, null)]) : null; // cache lokal macet? lanjut ke jaringan
    if (b) { terapkanBoot(b); shell(); const awal = (location.hash || '').slice(1); S.view = awal && menuUser().find(m => m[0] === awal) ? awal : 'dashboard'; await pilihAwal(); }
    try { const n = await api('auth.boot'); await kv.set('boot', n); const baru = !S.user; terapkanBoot(n); if (baru) { shell(); const awal = (location.hash || '').slice(1); S.view = awal && menuUser().find(m => m[0] === awal) ? awal : 'dashboard'; } else { isiProyek(); } if (!S.pid || !S.proyek.find(p => p.id === S.pid)) await pilihAwal(); else if (b) muatProyek(S.pid, true); else await pilihAwal(); render(); flushAntrean(); }
    catch (e) { if (e.offline && b) { toast('Mode offline: memakai data tersimpan.', 'wr'); } else if (!b) { throw e; } }
  }
  const sidik = a => (a || []).map(p => [p.id, p.nama, p.status, p.ada_bq ? 1 : 0, p.tgl_mulai || '', p.tgl_selesai || ''].join('|')).join('~');
  async function segarkanDaftar() { // proyek baru dari Admin muncul otomatis: 1 panggilan ringan, daftar penuh hanya dimuat bila berubah
    if (!S.user || !S.token || !navigator.onLine || S.segDaftar) return; S.segDaftar = true;
    try { const r = await api('proyek.sidik'); if (!S.user || r.s === sidik(S.proyek)) return;
      const n = await api('auth.boot'); await kv.set('boot', n); terapkanBoot(n); isiProyek();
      if (!S.pid || !S.proyek.find(p => p.id === S.pid)) await pilihAwal();
      const mr = $('#modal-root'); if (!S.editing && !(mr && mr.children.length)) render(); } catch (e) { } finally { S.segDaftar = false; } }
  function terapkanBoot(b) { S.user = b.user; S.cfg = b.pengaturan || {}; S.proyek = b.proyek || []; }
  async function pilihAwal() { let pid = null; try { pid = localStorage.getItem('imp_pid'); } catch (e) { } if (!S.proyek.find(p => p.id === pid)) pid = S.proyek[0] && S.proyek[0].id; if (pid) await muatProyek(pid); else { S.pid = null; S.data = null; S.D = null; render(); } }
  function keluar(paksa) { if (!paksa && S.token) api('auth.logout').catch(() => { }); S.token = null; S.user = null; S.data = null; S.D = null; S.view = 'dashboard'; try { history.replaceState(null, '', '#'); } catch (e) { } try { localStorage.removeItem('imp_t'); sessionStorage.removeItem('imp_t'); } catch (e) { } kv.kosong(); tampilLogin(paksa ? 'Sesi berakhir. Silakan masuk kembali.' : ''); }

  const needBQ = () => `<div class="card empty"><h3>BQ belum diimpor</h3><p>${admin() ? 'Impor BQ Excel agar WBS, bobot, dan Kurva S terbentuk.' : 'Admin perlu mengimpor BQ proyek ini terlebih dahulu.'}</p>${admin() ? '<button class="btn pri" data-a="go" data-v="bq">Impor BQ</button>' : ''}</div>`;
  const skel = () => '<div class="grid g4"><div class="skel"></div><div class="skel"></div><div class="skel"></div><div class="skel"></div></div><div class="skel" style="height:260px;margin-top:14px"></div>';
  const kosongProyek = () => `<div class="card empty"><h3>Belum ada proyek</h3><p>${admin() ? 'Buat proyek pertama, lalu impor BQ-nya.' : 'Belum ada proyek aktif. Proyek yang dibuat Admin akan muncul di sini secara otomatis.'}</p>${admin() ? '<button class="btn pri" data-a="go" data-v="proyek">Buat proyek</button>' : ''}</div>`;
  const noAkses = () => '<div class="card empty"><h3>Tidak tersedia</h3><p>Peran Anda hanya dapat melihat data pada layar ini.</p></div>';
  const wajib = f => () => { if (!S.proyek.length) return kosongProyek(); if (!S.data) return skel(); return f(); };
  const babNama = b => `${esc(b.kategori && b.kategori !== '-' ? b.kategori.charAt(0) + b.kategori.slice(1).toLowerCase() + ' · ' : '')}Bab ${esc(b.bab)}`;
  const statusBab = b => { const hi = S.data.hari_ini, p = S.D.progBab[b.id]; if (p >= 99.995) return 'selesai'; const s = b.tgl_mulai, e = b.tgl_selesai; if (!s || !e) return 'jalan'; if (p > 0) return 'jalan'; if (hi < s) return 'belum'; return 'jalan'; };

  // ===================== DASHBOARD / PORTOFOLIO / KURVA S =====================
  let ARR = null;
  const ketRiwayat = r => { const n = S.D.byId[r.wbs_id]; if (!n) return '-'; if (r.mode === 'BARIS') return `${esc(n.uraian)}${n.size ? ' ' + esc(n.size) : ''}: +${N(r.qty, 2)} ${esc(n.satuan)}`; return `${n.tipe === 'BAB' ? 'Bab ' + esc(n.bab) + ' ' : ''}${esc(n.uraian)} → ${P(r.persen, 1)}`; };
  const chipRw = s => s === 'AKTIF' ? '<span class="chip ok">Tercatat</span>' : '<span class="chip er">Dibatalkan</span>';
  V.dashboard = wajib(() => {
    const d = S.data, D = S.D, p = d.proyek; if (!D.baris.length) return needBQ();
    const r = D.ringkas, hi = Logika.hari(d.hari_ini), mg = d.material.filter(m => hi - Logika.hari(m.tanggal) < 7), sj = new Set(mg.filter(m => m.no_sj).map(m => m.no_sj)).size;
    ARR = Logika.agregasi(D.kurva, S.skala);
    const kpi = (l, v, s) => `<div class="card kpi"><div class="cap">${l}</div><div class="v">${v}</div><div class="sub">${s}</div></div>`;
    const top = D.baris.slice().sort((a, b) => b.bobot_persen - a.bobot_persen).slice(0, 5);
    return `<div class="row wrap" style="margin-bottom:14px"><div><h1>Dashboard Proyek</h1><div class="sub">${esc(p.nama)} · ${TGL(d.hari_ini)}${p.bq_no ? ' · BQ ' + esc(p.bq_no) : ''}</div></div><div class="sp"></div>${bisaTulis() ? `<button class="btn pri" data-a="go" data-v="input">${ic('plus')}Input Progres</button>` : ''}<button class="btn noprint" data-a="cetak">${ic('download')}Cetak</button></div>
    <div class="grid g4">${kpi('Progres realisasi', P(r.realisasi), 'kumulatif terpasang')}${kpi('Rencana', P(r.rencana), 'sesuai jadwal per bab')}
    <div class="card kpi"><div class="cap">Deviasi</div><div class="v">${r.deviasi > 0 ? '+' : ''}${N(r.deviasi, 2)}</div><div class="sub">poin persen · ${chipSt(r.status)}</div></div>${kpi('Material datang pekan ini', N(mg.length) + ' item', sj + ' surat jalan')}</div>
    <div class="grid g2" style="margin-top:14px"><div class="card"><div class="row wrap" style="margin-bottom:8px"><div><h3>Kurva S</h3>${legenda()}</div><div class="sp"></div>${segSkala()}</div>${chartSVG(ARR, 'ch-d')}</div>
    <div class="card"><h3>Progres per Bab</h3><div class="sub sm" style="margin-bottom:10px">Garis tegak = rencana hari ini</div><div class="col" style="gap:16px">${D.babs.map(b => `<div><div class="row sm" style="justify-content:space-between;gap:8px"><span>Bab ${esc(b.bab)} · ${esc(b.uraian.length > 34 ? b.uraian.slice(0, 33) + '…' : b.uraian)}</span><span class="num">${P(D.progBab[b.id], 1)}</span></div><div class="bar" role="img" aria-label="Bab ${esc(b.bab)} ${N(D.progBab[b.id], 1)} persen"><i style="width:${Math.min(100, D.progBab[b.id])}%"></i><b style="left:${Math.min(99.5, D.rencBab[b.id])}%"></b></div><div class="sub sm">Bobot ${P(D.bobotBab[b.id])}${b.tgl_mulai ? ' · ' + TGL(b.tgl_mulai) + ' – ' + TGL(b.tgl_selesai) : ' · jadwal belum diatur'}</div></div>`).join('')}</div></div></div>
    <div class="grid g2" style="margin-top:14px"><div class="card"><h3>Pekerjaan Penentu</h3><div class="sub sm">Baris dengan bobot terbesar</div><div class="list">${top.map(b => `<div class="li"><div class="sp"><div>${esc(b.uraian)} ${esc(b.size)}</div><div class="sub sm">Bab ${esc(b.bab)} · bobot ${P(b.bobot_persen)} · ${chipSup(b.supply)}</div><div class="bar" style="margin-top:6px"><i style="width:${Logika.pecahan(b, D.cum) * 100}%"></i></div></div><div class="num">${P(Logika.pecahan(b, D.cum) * 100, 0)}</div></div>`).join('')}</div></div>
    <div class="card"><h3>Aktivitas Terbaru</h3><div class="list">${d.riwayat.slice(0, 6).map(x => `<div class="li"><div class="sp"><div class="sm">${ketRiwayat(x)}</div><div class="sub sm num">${TGL(x.tanggal)} · ${esc(x.oleh)}</div></div>${chipRw(x.status)}</div>`).join('') || '<div class="empty sub">Belum ada progres.</div>'}</div></div></div>`;
  });
  AFTER.dashboard = () => ARR && pasangTip('ch-d', ARR);
  V.portofolio = () => {
    if (!S.proyek.length) return kosongProyek();
    const rows = S.proyek.slice().sort((a, b) => a.ringkas.deviasi - b.ringkas.deviasi);
    return `<h1 style="margin-bottom:14px">Semua Proyek</h1><div class="grid g3">${rows.map(p => `<button class="card" data-a="buka" data-id="${p.id}" style="text-align:left;cursor:pointer"><div class="row" style="align-items:flex-start"><div class="sp"><h3>${esc(p.nama)}</h3><div class="sub sm">${esc(p.lokasi || '')}${p.owner ? ' · ' + esc(p.owner) : ''}</div></div>${p.status === 'ARSIP' ? '<span class="chip">Arsip</span>' : ''}</div>
      ${p.ada_bq ? `<div class="row" style="margin:14px 0 6px"><div class="num" style="font-size:26px">${P(p.ringkas.realisasi, 1)}</div><div class="sub sm">dari rencana ${P(p.ringkas.rencana, 1)}</div></div><div class="bar"><i style="width:${Math.min(100, p.ringkas.realisasi)}%"></i><b style="left:${Math.min(99.5, p.ringkas.rencana)}%"></b></div><div style="margin-top:10px" class="row">${chipSt(p.ringkas.status)}<span class="sub sm num">${p.ringkas.deviasi > 0 ? '+' : ''}${N(p.ringkas.deviasi, 2)} pp</span></div>` : '<div class="sub" style="margin-top:14px">BQ belum diimpor</div>'}<div class="sub sm" style="margin-top:8px">${p.tgl_mulai ? TGL(p.tgl_mulai) + ' – ' + TGL(p.tgl_selesai) : ''}</div></button>`).join('')}</div>`;
  };
  V.kurva = wajib(() => {
    const D = S.D; if (!D.baris.length) return needBQ(); ARR = Logika.agregasi(D.kurva, S.skala); const r = D.ringkas;
    const rows = ARR.label.map((l, i) => { const rl = ARR.realisasi[i], rc = ARR.rencana[i], prev = i ? ARR.realisasi[i - 1] : 0; return `<tr><td>${esc(l)}</td><td class="num">${TGL(ARR.tanggal[i])}</td><td class="n num">${P(rc)}</td><td class="n num">${rl == null ? '-' : P(rl)}</td><td class="n num">${rl == null ? '-' : (rl - rc > 0 ? '+' : '') + N(rl - rc, 2)}</td><td class="n num">${rl == null || prev == null ? '-' : '+' + N(Math.max(0, rl - prev), 2)}</td></tr>`; }).join('');
    return `<div class="row wrap" style="margin-bottom:14px"><div><h1>Kurva S</h1><div class="sub">${esc(S.data.proyek.nama)} · ${chipSt(r.status)} · realisasi ${P(r.realisasi)} / rencana ${P(r.rencana)}</div></div><div class="sp"></div>${segSkala()}<button class="btn noprint" data-a="cetak">${ic('download')}Cetak</button></div>
    <div class="card">${legenda()}<div style="margin-top:8px">${chartSVG(ARR, 'ch-k', 340)}</div></div>
    <div class="card pad0" style="margin-top:14px"><div class="tw" style="max-height:420px"><table><thead><tr><th>Periode</th><th>Akhir periode</th><th class="n">Rencana</th><th class="n">Realisasi</th><th class="n">Deviasi (pp)</th><th class="n">Naik periode (pp)</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  });
  AFTER.kurva = () => ARR && pasangTip('ch-k', ARR);
  A.skala = el => { S.skala = el.dataset.v; render(); };

  // ===================== INPUT PROGRES =====================
  const PERSEN_SAT = ['set', 'join', 'titik', 'ls', 'lot', 'ttk'];
  const modeDef = b => PERSEN_SAT.includes(String(b.satuan).toLowerCase()) || b.qty <= 2 ? 'p' : 'q';
  async function kompres(file, sisi = 1280, q = .75) { const url = URL.createObjectURL(file), img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; }); const k = Math.min(1, sisi / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); return c.toDataURL('image/jpeg', q).split(',')[1]; }
  async function unggah(file, jenis) { if (!file) return ''; if (!navigator.onLine) { toast('Offline: foto/berkas tidak ikut terkirim.', 'wr'); return ''; } const mime = file.type === 'application/pdf' ? 'application/pdf' : 'image/jpeg', b64 = mime === 'application/pdf' ? await new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(file); }) : await kompres(file); const r = await api('berkas.unggah', { id: S.pid, nama: file.name || 'foto.jpg', mime, base64: b64, jenis }); return r.id; }
  V.input = wajib(() => {
    if (!bisaTulis()) return noAkses(); const D = S.D; if (!D.baris.length) return needBQ(); const t = S.tab.input || 'bab', hi = S.data.hari_ini;
    const tabs = `<div class="tabs" role="tablist">${[['bab', 'Per Bab'], ['baris', 'Per Baris'], ['riwayat', 'Riwayat dan Koreksi']].map(([k, l]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-a="tab" data-k="input" data-v="${k}">${l}</button>`).join('')}</div>`;
    const head = `<div class="row wrap" style="margin-bottom:10px"><div><h1>Input Progres</h1><div class="sub">Dihitung dari pekerjaan yang sudah <b>terpasang</b>.</div></div><div class="sp"></div><div class="fl" style="width:180px"><label for="in-tgl">Tanggal pelaksanaan</label><input type="date" id="in-tgl" value="${esc(S.tglInput || hi)}" max="${hi}" data-i="tgl"></div></div>`;
    if (t === 'riwayat') return head + tabs + riwayatHtml();
    if (t === 'baris') return head + tabs + barisHtml();
    const f = S.fBab || 'jalan', bs = D.babs.filter(b => f === 'semua' || statusBab(b) === f);
    const chips = `<div class="seg" style="margin-bottom:12px">${[['jalan', 'Berjalan'], ['belum', 'Belum mulai'], ['selesai', 'Selesai'], ['semua', 'Semua']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-a="fbab" data-v="${k}">${l}</button>`).join('')}</div>`;
    const kartu = b => { const cur = D.progBab[b.id], rc = D.rencBab[b.id], sel = rc - cur; return `<div class="card bab"><div class="hd"><div><div class="cap">${babNama(b)}</div><h4>${esc(b.uraian)}</h4><div class="sub sm">Bobot ${P(D.bobotBab[b.id])} · ${(D.barisByBab[b.id] || []).length} baris · ${b.tgl_mulai ? TGL(b.tgl_mulai) + ' – ' + TGL(b.tgl_selesai) : '<span style="color:var(--wr)">jadwal belum diatur</span>'}</div></div>
      <div class="fl" style="align-items:flex-end"><label class="sub sm" for="pb-${b.id}">Progres baru (%)</label><input class="pin" id="pb-${b.id}" type="number" inputmode="decimal" step="0.1" min="${+cur.toFixed(2)}" max="100" value="${(+cur.toFixed(2))}" data-i="pb" data-bab="${b.id}" data-cur="${cur}"></div></div>
      <div class="bar" aria-hidden="true"><i style="width:${Math.min(100, cur)}%"></i><b style="left:${Math.min(99.5, rc)}%"></b></div>
      <div class="row wrap sm"><span>Sekarang <b class="num">${P(cur, 1)}</b></span><span>Rencana <b class="num">${P(rc, 1)}</b></span>${b.tgl_mulai ? (sel > 0.5 ? `<span class="chip wr">Tertinggal ${N(sel, 1)} pp</span>` : '<span class="chip ok">Sesuai/lebih</span>') : ''}<span class="sp"></span><span class="sub" id="nk-${b.id}"></span></div>
      <div class="stp" role="group" aria-label="Pilihan cepat">${[1, 5, 10].map(n => `<button data-a="pb-set" data-bab="${b.id}" data-v="+${n}">+${n}</button>`).join('')}${[25, 50, 75, 100].map(n => `<button data-a="pb-set" data-bab="${b.id}" data-v="${n}">${n}%</button>`).join('')}${b.tgl_mulai ? `<button data-a="pb-set" data-bab="${b.id}" data-v="rencana">Samakan rencana</button>` : ''}</div></div>`; };
    return head + tabs + `<div class="card" style="margin-bottom:12px"><div class="fl"><label for="in-cat">Catatan (opsional)</label><input id="in-cat" data-i="mf" placeholder="Contoh: pemasangan pipa lantai 2 selesai" maxlength="300"></div></div>${chips}<div class="col">${bs.map(kartu).join('') || '<div class="card empty sub">Tidak ada bab pada filter ini.</div>'}</div>
    <div class="savebar"><span class="sp sub" id="in-ring">Belum ada perubahan</span><input type="file" id="in-foto" accept="image/*" capture="environment" hidden><button class="btn" data-a="foto">${ic('cam')}<span id="foto-n">Foto (opsional)</span></button><button class="btn pri" data-a="pb-simpan">Simpan progres</button></div>`;
  });
  AFTER.input = () => { S.editing = false; };
  function barisHtml() {
    const D = S.D, babId = S.babPilih || (D.babs.find(b => statusBab(b) === 'jalan') || D.babs[0]).id, bab = D.byId[babId], bs = D.barisByBab[babId] || [];
    const groups = {}; bs.forEach(b => (groups[b.parent_id] = groups[b.parent_id] || []).push(b));
    const rows = Object.keys(groups).map(pid => { const it = D.byId[pid], arr = groups[pid], sisaItem = arr.some(b => b.qty - (D.cum[b.id] || 0) > 1e-6);
      return `<details class="it" ${arr.length <= 3 ? 'open' : ''} data-text="${esc((it.uraian + ' ' + arr.map(x => x.size).join(' ')).toLowerCase())}"><summary><div class="sp"><b>${esc(it.uraian)}</b>${it.spesifikasi ? `<div class="sub sm">${esc(it.spesifikasi.slice(0, 90))}</div>` : ''}</div><span class="sub sm">${arr.length} baris</span>${sisaItem ? `<button class="btn sm" data-a="item-selesai" data-id="${pid}">Selesaikan item</button>` : '<span class="chip ok">Selesai</span>'}</summary>
      ${arr.map(b => { const c = D.cum[b.id] || 0, sisa = Math.max(0, b.qty - c), m = modeDef(b); return `<div class="br"><div><b>${esc(b.size || '—')}</b> ${chipSup(b.supply)}<div class="sub sm num">BQ ${N(b.qty, 2)} ${esc(b.satuan)} · terpasang ${N(c, 2)} · sisa ${N(sisa, 2)} · ${P(Logika.pecahan(b, D.cum) * 100, 0)}</div></div>${sisa <= 1e-6 ? '<span class="chip ok">Selesai</span>' : `<div class="row" style="gap:6px"><select data-i="bm" data-id="${b.id}" style="width:74px;min-height:40px" aria-label="Jenis isian"><option value="q" ${m === 'q' ? 'selected' : ''}>Qty</option><option value="p" ${m === 'p' ? 'selected' : ''}>%</option></select><input type="number" inputmode="decimal" step="any" min="0" style="width:96px;min-height:40px" data-i="bin" data-id="${b.id}" data-mode="${m}" aria-label="Isian ${esc(b.uraian)} ${esc(b.size)}"><button class="btn sm" data-a="br-selesai" data-id="${b.id}">Selesai</button></div>`}</div>`; }).join('')}</details>`; }).join('');
    return `<div class="row wrap" style="margin-bottom:12px"><div class="fl" style="min-width:240px;flex:1"><label for="br-bab">Bab</label><select id="br-bab" data-i="babpilih">${D.babs.map(b => `<option value="${b.id}" ${b.id === babId ? 'selected' : ''}>Bab ${esc(b.bab)} · ${esc(b.uraian)}</option>`).join('')}</select></div><div class="fl" style="min-width:200px;flex:1"><label for="br-cari">Cari uraian atau ukuran</label><input id="br-cari" type="search" placeholder="mis. valve 4" data-i="cari"></div></div>
    <div class="sub sm" style="margin-bottom:8px">Qty = tambahan terpasang hari ini. % = persen kumulatif baris. Satuan Set/Join/Titik memakai % secara bawaan.</div><div id="br-list">${rows || '<div class="card empty sub">Tidak ada baris.</div>'}</div>
    <div class="savebar"><span class="sp sub" id="in-ring">Isi qty atau persen pada baris yang dikerjakan</span><input type="file" id="in-foto" accept="image/*" capture="environment" hidden><button class="btn" data-a="foto">${ic('cam')}<span id="foto-n">Foto (opsional)</span></button><button class="btn pri" data-a="br-simpan">Simpan progres</button></div>`;
  }
  function riwayatHtml() {
    const rw = S.data.riwayat.slice(0, 60), boleh = r => r.status === 'AKTIF' && (admin() || r.oleh_id === S.user.id);
    return `<div class="card pad0"><div class="tw"><table><thead><tr><th>Tanggal</th><th>Pekerjaan</th><th>Petugas</th><th>Status</th><th></th></tr></thead><tbody>${rw.map(r => `<tr><td class="num">${TGL(r.tanggal)}</td><td>${ketRiwayat(r)}${r.catatan ? `<div class="sub sm">${esc(r.catatan)}</div>` : ''}</td><td>${esc(r.oleh)}</td><td>${chipRw(r.status)}</td><td class="tr" style="white-space:nowrap">${boleh(r) ? `<button class="btn sm" data-a="koreksi" data-g="${r.grup_id}">Koreksi</button> <button class="btn sm gh" data-a="batal" data-g="${r.grup_id}">Batalkan</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="5" class="empty">Belum ada riwayat.</td></tr>'}</tbody></table></div></div>`;
  }
  // --- aksi input ---
  I.tgl = el => { S.tglInput = el.value; S.editing = true; };
  I.mf = () => { S.editing = true; };
  I.babpilih = el => { S.babPilih = el.value; render(); };
  I.cari = el => { const q = el.value.toLowerCase().trim(); $$('#br-list details').forEach(d => { d.hidden = q && !d.dataset.text.includes(q); if (q && !d.hidden) d.open = true; }); };
  I.bm = el => { const inp = $(`[data-i="bin"][data-id="${el.dataset.id}"]`); inp.dataset.mode = el.value; inp.value = ''; ringBaris(); };
  I.bin = () => { S.editing = true; ringBaris(); };
  I.pb = el => { S.editing = true; ringBab(); };
  function ringBab() { let n = 0, poin = 0; $$('[data-i="pb"]').forEach(el => { const cur = +el.dataset.cur, v = parseFloat(el.value), lab = $('#nk-' + el.dataset.bab); if (v > cur + 0.004) { n++; poin += (v - cur) * S.D.bobotBab[el.dataset.bab] / 100; lab.textContent = '+' + N(v - cur, 2) + ' poin bab'; } else lab.textContent = ''; }); $('#in-ring').textContent = n ? n + ' bab diubah · +' + N(poin, 2) + ' poin progres proyek' : 'Belum ada perubahan'; }
  function ringBaris() { const n = $$('[data-i="bin"]').filter(e => parseFloat(e.value) > 0).length; $('#in-ring').textContent = n ? n + ' baris akan disimpan' : 'Isi qty atau persen pada baris yang dikerjakan'; }
  A.tab = el => { S.tab[el.dataset.k] = el.dataset.v; render(); };
  A.fbab = el => { S.fBab = el.dataset.v; render(); };
  A['pb-set'] = el => { const inp = $('#pb-' + el.dataset.bab), cur = +inp.dataset.cur, v = el.dataset.v; let x; if (v === 'rencana') x = S.D.rencBab[el.dataset.bab]; else if (v[0] === '+') x = (parseFloat(inp.value) || cur) + +v.slice(1); else x = +v; inp.value = +Math.max(cur, Math.min(100, x)).toFixed(2); S.editing = true; ringBab(); };
  A.foto = () => $('#in-foto').click();
  I.foto = el => { S.editing = true; S.foto = el.files[0] || null; const l = $('#foto-n'); if (l) l.textContent = S.foto ? 'Foto dipilih' : 'Foto (opsional)'; };
  async function simpanProgres(items, label) {
    if (!items.length) return toast('Belum ada perubahan untuk disimpan.', 'wr');
    const tgl = S.tglInput || S.data.hari_ini; let foto_id = ''; try { if (S.foto) foto_id = await unggah(S.foto, 'FOTO'); } catch (e) { toast('Foto gagal diunggah: ' + e.message, 'wr'); }
    const payload = { id: S.pid, tanggal: tgl, client_id: uuid(), items, catatan: ($('#in-cat') || {}).value || '', foto_id };
    const r = await gagal(() => kirim('progres.simpan', payload, label, () => lokalProgres(payload))); if (r) { S.foto = null; toast(r.antri ? 'Tersimpan offline.' : 'Progres tersimpan.', 'ok'); S.editing = false; render(); }
  }
  A['pb-simpan'] = async () => {
    const items = [], lonjak = [], lim = +S.cfg.LONJAKAN_POIN || 20;
    $$('[data-i="pb"]').forEach(el => { const cur = +el.dataset.cur, v = parseFloat(el.value); if (v > cur + 0.004) { if (v > 100.0001) return; items.push({ ref: el.dataset.bab, persen: Math.min(100, v) }); if (v - cur > lim) lonjak.push(S.D.byId[el.dataset.bab].bab); } });
    if (lonjak.length && !await konfirmasi('Lonjakan besar', `Kenaikan lebih dari ${lim} poin pada Bab ${lonjak.join(', ')}. Pastikan angkanya benar.`, 'Ya, simpan')) return;
    simpanProgres(items, 'Progres per bab');
  };
  A['br-simpan'] = () => {
    const items = []; let salah = false;
    $$('[data-i="bin"]').forEach(el => { el.classList.remove('err'); const v = parseFloat(el.value); if (!(v > 0)) return; const b = S.D.byId[el.dataset.id], c = S.D.cum[b.id] || 0, sisa = b.qty - c, mode = el.dataset.mode;
      if (mode === 'q') { if (v > sisa + 1e-6) { el.classList.add('err'); salah = true; return; } items.push({ ref: b.id, qty: v }); } else { if (v > 100 || v / 100 * b.qty <= c + 1e-9) { el.classList.add('err'); salah = true; return; } items.push({ ref: b.id, persen: v }); } });
    if (salah) return toast('Periksa isian bertanda merah: tidak boleh melebihi sisa, dan persen harus lebih besar dari progres saat ini.', 'er');
    simpanProgres(items, 'Progres per baris');
  };
  A['br-selesai'] = el => { const inp = $(`[data-i="bin"][data-id="${el.dataset.id}"]`), b = S.D.byId[el.dataset.id]; inp.value = inp.dataset.mode === 'p' ? 100 : +(b.qty - (S.D.cum[b.id] || 0)).toFixed(6); S.editing = true; ringBaris(); };
  A['item-selesai'] = (el, ev) => { ev.preventDefault(); S.D.baris.filter(b => b.parent_id === el.dataset.id).forEach(b => { const inp = $(`[data-i="bin"][data-id="${b.id}"]`); if (inp) { inp.value = inp.dataset.mode === 'p' ? 100 : +(b.qty - (S.D.cum[b.id] || 0)).toFixed(6); } }); S.editing = true; ringBaris(); };
  A.koreksi = el => {
    const r = S.data.riwayat.find(x => x.grup_id === el.dataset.g), n = S.D.byId[r.wbs_id]; if (!r || !n) return; const brs = r.mode === 'BARIS';
    modal(`<h3>Koreksi input</h3><div class="sub" style="margin-bottom:10px">${ketRiwayat(r)}</div><div class="form"><div class="fl"><label for="k-tgl">Tanggal</label><input type="date" id="k-tgl" value="${esc(r.tanggal)}" max="${S.data.hari_ini}"></div><div class="fl"><label for="k-v">${brs ? 'Qty terpasang (' + esc(n.satuan) + ')' : 'Persen kumulatif baru (%)'}</label><input id="k-v" type="number" step="any" min="0" value="${brs ? r.qty : r.persen}"></div></div><div class="sub sm" style="margin-top:8px">Input lama dibatalkan dan diganti dengan nilai baru. Perubahan tercatat di audit log. Koreksi memerlukan koneksi internet.</div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Batal</button><button class="btn pri" id="k-ok">Simpan koreksi</button></div>`);
    $('#k-ok').onclick = async () => { const v = parseFloat($('#k-v').value); if (!(v > 0)) return toast('Isi nilai yang benar.', 'er'); const it = brs ? { ref: r.wbs_id, qty: v } : { ref: r.wbs_id, persen: v }; if (!navigator.onLine) return toast('Koreksi memerlukan koneksi internet.', 'er');
      const x = await gagal(() => api('progres.simpan', { id: S.pid, tanggal: $('#k-tgl').value, ganti_grup: r.grup_id, items: [it], catatan: r.catatan, foto_id: r.foto_id, client_id: uuid() })); if (x) { tutup(); toast('Koreksi tersimpan.', 'ok'); await muatProyek(S.pid, true); render(); } };
  };
  A.batal = async el => { const alasan = await tanya('Batalkan input?', 'Alasan pembatalan (wajib)'); if (alasan == null) return; if (!alasan.trim()) return toast('Alasan wajib diisi.', 'er'); if (!navigator.onLine) return toast('Pembatalan memerlukan koneksi internet.', 'er');
    const x = await gagal(() => api('progres.batal', { id: S.pid, grup_id: el.dataset.g, alasan })); if (x) { toast('Input dibatalkan.', 'ok'); await muatProyek(S.pid, true); render(); } };

  // ===================== MATERIAL =====================
  const lihatBerkas = async (el) => { const r = await gagal(() => api('berkas.ambil', { id: S.pid, fid: el.dataset.f })); if (!r) return; modal(r.mime === 'application/pdf' ? `<h3>Surat jalan</h3><iframe title="Surat jalan" style="width:100%;height:60vh;border:0" src="data:application/pdf;base64,${r.base64}"></iframe><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-a="tutup">Tutup</button></div>` : `<h3>Berkas</h3><img alt="Berkas terlampir" style="max-width:100%;border-radius:8px" src="data:${r.mime};base64,${r.base64}"><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-a="tutup">Tutup</button></div>`); };
  A.berkas = lihatBerkas; A.tutup = tutup;
  const namaB = b => `${esc(b.uraian)}${b.size ? ' <span class="mut">' + esc(b.size) + '</span>' : ''}`;
  V.material = wajib(() => {
    const D = S.D; if (!D.baris.length) return needBQ(); const t = S.tab.material || 'datang', w = bisaTulis();
    const tabs = `<div class="tabs" role="tablist">${[['datang', 'Material Datang'], ['onsite', 'Material On Site'], ['opname', 'Stock Opname']].map(([k, l]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-a="tab" data-k="material" data-v="${k}">${l}</button>`).join('')}</div>`;
    const head = `<div style="margin-bottom:10px"><h1>Material</h1><div class="sub">Material datang dicatat terpisah dari progres pemasangan dan tidak memengaruhi Kurva S.</div></div>`;
    const mat = D.baris.filter(b => b.supply !== 'JASA');
    if (t === 'onsite') {
      const rows = mat.filter(b => D.datang[b.id] || D.cum[b.id]);
      return head + tabs + `<div class="row wrap" style="margin-bottom:10px"><div class="fl" style="flex:1;min-width:220px"><label for="os-bab">Bab</label><select id="os-bab" data-i="osf"><option value="">Semua bab</option>${D.babs.map(b => `<option value="${b.id}">Bab ${esc(b.bab)} · ${esc(b.uraian)}</option>`).join('')}</select></div><div class="fl" style="flex:1;min-width:200px"><label for="os-q">Cari</label><input id="os-q" type="search" data-i="osf"></div></div><div class="card pad0"><div class="tw" style="max-height:60vh"><table><thead><tr><th>Material</th><th>Bab</th><th>Supply</th><th class="n">BQ</th><th class="n">Datang</th><th class="n">Terpasang</th><th class="n">Di lapangan</th><th>Catatan</th></tr></thead><tbody id="os-body">${onsiteRows(rows)}</tbody></table></div></div>${rows.length ? '' : '<div class="empty sub">Belum ada material datang.</div>'}`;
    }
    if (t === 'opname') {
      const rows = mat.filter(b => (D.datang[b.id] || 0) - (D.cum[b.id] || 0) > 1e-6);
      return head + tabs + (w ? `<div class="card"><h3>Stock opname material sisa</h3><div class="sub sm">Qty sistem = total datang − terpasang. Isi qty fisik hasil hitung di lapangan; kosongkan baris yang tidak dihitung.</div>
      <div class="row wrap" style="margin:10px 0"><div class="fl" style="width:180px"><label for="op-tgl">Tanggal</label><input type="date" id="op-tgl" data-i="mf" value="${S.data.hari_ini}" max="${S.data.hari_ini}"></div><div class="fl" style="flex:1;min-width:200px"><label for="op-q">Cari material</label><input id="op-q" type="search" data-i="opq"></div></div>
      <div class="tw" style="max-height:50vh"><table><thead><tr><th>Material</th><th class="n">Qty sistem</th><th>Qty fisik</th></tr></thead><tbody id="op-body">${rows.map(b => `<tr data-text="${esc((b.uraian + ' ' + b.size).toLowerCase())}"><td>${namaB(b)}<div class="sub sm">Bab ${esc(b.bab)} · ${esc(b.satuan)}</div></td><td class="n num">${N((D.datang[b.id] || 0) - (D.cum[b.id] || 0), 2)}</td><td><input type="number" step="any" min="0" style="min-width:100px" data-i="ofis" data-id="${b.id}" aria-label="Qty fisik ${esc(b.uraian)} ${esc(b.size)}"></td></tr>`).join('') || '<tr><td colspan="3" class="empty">Tidak ada material tersisa di lapangan.</td></tr>'}</tbody></table></div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn pri" data-a="op-simpan">Simpan opname</button></div></div>` : '') +
      `<div class="card pad0" style="margin-top:14px"><div class="tw"><table><thead><tr><th>Tanggal</th><th>Material</th><th class="n">Sistem</th><th class="n">Fisik</th><th class="n">Selisih</th><th>Petugas</th></tr></thead><tbody>${S.data.opname.slice().reverse().slice(0, 40).map(o => { const b = D.byId[o.wbs_id] || {}; return `<tr><td class="num">${TGL(o.tanggal)}</td><td>${namaB(b)}</td><td class="n num">${N(o.sistem, 2)}</td><td class="n num">${N(o.fisik, 2)}</td><td class="n num"><span class="chip ${Math.abs(o.selisih) < 1e-6 ? 'ok' : 'wr'}">${o.selisih > 0 ? '+' : ''}${N(o.selisih, 2)}</span></td><td>${esc(o.petugas)}</td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">Belum ada opname.</td></tr>'}</tbody></table></div></div>`;
    }
    const kr = S.kr || [];
    return head + tabs + `<div class="row" style="justify-content:flex-end;margin-bottom:10px"><button class="btn" data-a="md-pdf">${ic('download')}Rekap PDF</button></div>` + (w ? `<div class="card"><h3>Catat material datang</h3><div class="form" style="margin:10px 0"><div class="fl"><label for="md-tgl">Tanggal datang</label><input type="date" id="md-tgl" data-i="mf" value="${S.data.hari_ini}" max="${S.data.hari_ini}"></div><div class="fl"><label for="md-sj">Nomor surat jalan</label><input id="md-sj" data-i="mf" maxlength="60" placeholder="mis. SJ-0312"></div>
      <div class="fl full"><label for="md-file">Foto atau PDF surat jalan (opsional)</label><input type="file" id="md-file" data-i="mf" accept="image/*,application/pdf"></div><div class="fl full"><label for="md-q">Cari material untuk ditambahkan</label><input id="md-q" type="search" placeholder="ketik uraian atau ukuran, mis. pipa 3" data-i="mcari" autocomplete="off"><div class="list card pad0 hide" id="md-hasil" style="max-height:240px;overflow:auto;margin-top:6px"></div></div></div>
      <div id="md-kr">${krHtml()}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn pri" data-a="md-simpan">Simpan material datang</button></div></div>` : '') +
      `<div class="card pad0" style="margin-top:14px"><div class="tw"><table><thead><tr><th>Tanggal</th><th>Surat jalan</th><th>Material</th><th class="n">Qty</th><th>Sumber</th><th>Pencatat</th><th></th></tr></thead><tbody>${S.data.material.slice().sort((a, b) => a.tanggal < b.tanggal ? 1 : -1).slice(0, 60).map(m => { const b = D.byId[m.wbs_id] || {}; return `<tr><td class="num">${TGL(m.tanggal)}</td><td>${esc(m.no_sj || '-')}${m.berkas_id ? ` <button class="btn sm gh" data-a="berkas" data-f="${m.berkas_id}">Lihat</button>` : ''}</td><td>${namaB(b)}</td><td class="n num">${N(m.qty, 2)} ${esc(b.satuan)}</td><td>${chipSup(m.sumber)}</td><td>${esc(m.oleh)}</td><td>${w ? `<button class="btn sm gh" data-a="md-batal" data-id="${m.id}" aria-label="Batalkan">${ic('trash')}</button>` : ''}</td></tr>`; }).join('') || '<tr><td colspan="7" class="empty">Belum ada material datang.</td></tr>'}</tbody></table></div></div>`;
  });
  function onsiteRows(rows) { const D = S.D; return rows.map(b => { const dt = D.datang[b.id] || 0, c = D.cum[b.id] || 0, ada = dt - c, flag = c > dt + 1e-6 ? '<span class="chip wr">Terpasang melebihi datang</span>' : dt > b.qty + 1e-6 ? '<span class="chip wr">Datang melebihi BQ</span>' : ''; return `<tr data-bab="${b.bab_id}" data-text="${esc((b.uraian + ' ' + b.size).toLowerCase())}"><td>${namaB(b)}</td><td>${esc(b.bab)}</td><td>${chipSup(b.supply)}</td><td class="n num">${N(b.qty, 2)} ${esc(b.satuan)}</td><td class="n num">${N(dt, 2)}</td><td class="n num">${N(c, 2)}</td><td class="n num"><b>${N(ada, 2)}</b></td><td>${flag}</td></tr>`; }).join(''); }
  const krHtml = () => (S.kr || []).length ? `<div class="tw"><table><tbody>${S.kr.map(k => { const b = S.D.byId[k.id]; return `<tr><td>${namaB(b)}<div class="sub sm">BQ ${N(b.qty, 2)} ${esc(b.satuan)} · datang ${N(S.D.datang[b.id] || 0, 2)}</div></td><td style="width:130px"><input type="number" step="any" min="0" value="${k.qty}" data-i="kq" data-id="${k.id}" aria-label="Qty datang"></td><td style="width:50px"><button class="btn sm gh" data-a="kr-hapus" data-id="${k.id}" aria-label="Hapus">${ic('x')}</button></td></tr>`; }).join('')}</tbody></table></div>` : '<div class="sub sm">Belum ada material dipilih.</div>';
  I.mcari = el => { S.editing = true; const q = el.value.toLowerCase().trim(), box = $('#md-hasil'); if (q.length < 2) return box.classList.add('hide'); const hs = S.D.baris.filter(b => b.supply !== 'JASA' && (b.uraian + ' ' + b.size).toLowerCase().includes(q)).slice(0, 15); box.classList.toggle('hide', !hs.length); box.innerHTML = hs.map(b => `<button class="li nv" style="min-height:44px;height:auto;padding:8px 12px" data-a="kr-tambah" data-id="${b.id}"><span class="sp">${namaB(b)}<span class="sub sm" style="display:block">Bab ${esc(b.bab)} · ${N(b.qty, 2)} ${esc(b.satuan)} · ${(SUP[b.supply] || [])[0]}</span></span>${ic('plus')}</button>`).join(''); };
  A['kr-tambah'] = el => { S.kr = S.kr || []; if (!S.kr.find(k => k.id === el.dataset.id)) S.kr.push({ id: el.dataset.id, qty: '' }); $('#md-kr').innerHTML = krHtml(); $('#md-hasil').classList.add('hide'); $('#md-q').value = ''; };
  A['kr-hapus'] = el => { S.kr = S.kr.filter(k => k.id !== el.dataset.id); $('#md-kr').innerHTML = krHtml(); };
  I.kq = el => { const k = S.kr.find(x => x.id === el.dataset.id); if (k) k.qty = el.value; S.editing = true; };
  I.osf = () => { const b = $('#os-bab').value, q = $('#os-q').value.toLowerCase().trim(); $$('#os-body tr').forEach(tr => { tr.hidden = (b && tr.dataset.bab !== b) || (q && !tr.dataset.text.includes(q)); }); };
  I.opq = el => { const q = el.value.toLowerCase().trim(); $$('#op-body tr').forEach(tr => { tr.hidden = q && tr.dataset.text && !tr.dataset.text.includes(q); }); };
  I.ofis = () => { S.editing = true; };
  A['md-simpan'] = async () => {
    const rows = (S.kr || []).map(k => ({ wbs_id: k.id, qty: parseFloat(k.qty) })); if (!rows.length || rows.some(r => !(r.qty > 0))) return toast('Pilih material dan isi qty datang (lebih dari 0).', 'er');
    let berkas_id = ''; try { const f = $('#md-file').files[0]; if (f) berkas_id = await unggah(f, 'SJ'); } catch (e) { toast('Surat jalan gagal diunggah: ' + e.message, 'wr'); }
    const payload = { id: S.pid, tanggal: $('#md-tgl').value, no_surat_jalan: $('#md-sj').value, berkas_id, rows, client_id: uuid() };
    const r = await gagal(() => kirim('material.simpan', payload, 'Material datang')); if (r) { S.kr = []; S.editing = false; (r.peringatan || []).forEach(w => toast(w, 'wr')); toast(r.antri ? 'Tersimpan offline.' : 'Material datang tersimpan.', 'ok'); render(); }
  };
  A['md-pdf'] = () => { const ms = S.data.material; if (!ms.length) return toast('Belum ada material datang untuk direkap.', 'er'); const tg = ms.map(m => m.tanggal).sort(), dari = tg[0], sampai = tg[tg.length - 1] > S.data.hari_ini ? tg[tg.length - 1] : S.data.hari_ini;
    modal(`<h3>Rekap material datang (PDF)</h3><div class="sub sm" style="margin-bottom:10px">Pilih periode tanggal datang. Rekap berisi rincian per surat jalan dan total per material terhadap BQ.</div><div class="form"><div class="fl"><label for="rk-dari">Dari tanggal</label><input type="date" id="rk-dari" value="${dari}"></div><div class="fl"><label for="rk-sampai">Sampai tanggal</label><input type="date" id="rk-sampai" value="${sampai}"></div></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Batal</button><button class="btn pri" id="rk-ok" data-a="md-pdf-ok">Buat PDF</button></div>`); };
  A['md-pdf-ok'] = async el => { const dari = $('#rk-dari').value, sampai = $('#rk-sampai').value; if (!dari || !sampai) return toast('Isi kedua tanggal.', 'er'); if (dari > sampai) return toast('Tanggal awal tidak boleh setelah tanggal akhir.', 'er');
    const D = S.D, d = S.data, ms = d.material.filter(m => m.tanggal >= dari && m.tanggal <= sampai).sort((a, b) => a.tanggal === b.tanggal ? String(a.no_sj || '').localeCompare(String(b.no_sj || '')) : a.tanggal < b.tanggal ? -1 : 1); if (!ms.length) return toast('Tidak ada material datang pada periode ini.', 'er');
    await sibuk(el, 'Membuat PDF...', () => gagal(async () => {
      const { doc, y: y0 } = await mulaiPdf(d.proyek.nama, ['Rekap material datang', 'Periode ' + TGL(dari) + ' - ' + TGL(sampai), d.proyek.bq_no ? 'BQ ' + d.proyek.bq_no : '']); let y = y0;
      const sj = new Set(ms.map(m => m.tanggal + '|' + (m.no_sj || ''))).size, per = {}; ms.forEach(m => { per[m.wbs_id] = (per[m.wbs_id] || 0) + m.qty; });
      y = tabelPdf(doc, y, 'Ringkasan', ['Pengiriman (surat jalan)', 'Jenis material', 'Catatan datang'], [[String(sj), String(Object.keys(per).length), String(ms.length)]], { 0: { halign: 'center' }, 1: { halign: 'center' }, 2: { halign: 'center' } });
      y = tabelPdf(doc, y, 'Rincian material datang', ['Tanggal', 'No. surat jalan', 'Material', 'Qty', 'Sumber', 'Pencatat'], ms.map(m => { const b = D.byId[m.wbs_id] || {}; return [TGL(m.tanggal), m.no_sj || '-', namaTx(b), N(m.qty, 2) + ' ' + (b.satuan || ''), (SUP[m.sumber] || [m.sumber || '-'])[0], m.oleh || '-']; }), { 0: { cellWidth: 24 }, 1: { cellWidth: 26 }, 3: { halign: 'right', cellWidth: 28 }, 4: { cellWidth: 16 }, 5: { cellWidth: 24 } });
      y = tabelPdf(doc, y, 'Rekap per material', ['Material', 'Bab', 'BQ', 'Datang (periode)', 'Datang (kumulatif)', 'Belum datang'], D.baris.filter(b => per[b.id]).map(b => { const kum = D.datang[b.id] || 0; return [namaTx(b), b.bab, N(b.qty, 2) + ' ' + b.satuan, N(per[b.id], 2), N(kum, 2), N(Math.max(0, b.qty - kum), 2)]; }), { 1: { halign: 'center', cellWidth: 12 }, 2: { halign: 'right', cellWidth: 26 }, 3: { halign: 'right', cellWidth: 24 }, 4: { halign: 'right', cellWidth: 26 }, 5: { halign: 'right', cellWidth: 22 } });
      kakiPdf(doc); tutup(); await unduhBerkas(doc.output('blob'), 'Rekap-Material-Datang-' + dari + '_' + sampai + '.pdf'); })); };
  A['md-batal'] = async el => { if (!await konfirmasi('Batalkan catatan?', 'Catatan material datang ini akan dibatalkan.', 'Batalkan', true)) return; const r = await gagal(() => kirim('material.batal', { id: S.pid, mid: el.dataset.id })); if (r) { toast('Dibatalkan.', 'ok'); render(); } };
  A['op-simpan'] = async () => { const rows = $$('[data-i="ofis"]').filter(e => e.value !== '').map(e => ({ wbs_id: e.dataset.id, qty_fisik: parseFloat(e.value) })); if (!rows.length) return toast('Isi qty fisik minimal satu baris.', 'er'); const r = await gagal(() => kirim('opname.simpan', { id: S.pid, tanggal: $('#op-tgl').value, rows })); if (r) { toast('Opname tersimpan.', 'ok'); S.editing = false; render(); } };

  // ===================== EKSPOR: PDF & EXCEL (desktop, iOS, Android) =====================
  const hp = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  function siapEkspor() { // muat pustaka PDF/Excel di latar saat halaman ekspor dibuka, supaya tombol langsung bereaksi
    if (!navigator.onLine || (navigator.connection && navigator.connection.saveData)) return;
    const muat = () => { const w = S.view; if (w !== 'laporan' && w !== 'material') return; const p = [loadScript('vendor/jspdf.umd.min.js').then(() => loadScript('vendor/jspdf.plugin.autotable.min.js'))]; if (w === 'laporan') p.push(loadScript('vendor/xlsx.full.min.js')); Promise.all(p).catch(() => { }); };
    (window.requestIdleCallback || (f => setTimeout(f, 600)))(muat);
  }
  function simpanBlob(blob, nama) { const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = nama; a.rel = 'noopener'; a.style.display = 'none'; document.body.appendChild(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 60000); }
  async function unduhBerkas(blob, nama) { // desktop: unduh langsung. HP: lembar berbagi (Simpan ke Berkas / Drive / WhatsApp); bila tidak bisa: dialog dengan tombol Unduh dan Buka
    if (!hp()) { simpanBlob(blob, nama); toast(nama + ' diunduh.', 'ok'); return; }
    let file = null; try { file = new File([blob], nama, { type: blob.type }); } catch (e) { }
    if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: nama }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    dialogBerkas(blob, nama, file);
  }
  function dialogBerkas(blob, nama, file) {
    if (S._brk) { try { URL.revokeObjectURL(S._brk.url); } catch (e) { } }
    const url = URL.createObjectURL(blob), bagi = !!(file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })); S._brk = { url, file, nama };
    modal(`<h3>Berkas siap</h3><div class="sub" style="margin-bottom:12px">${esc(nama)} · ${kb(blob.size)}</div><div class="col" style="gap:10px">${bagi ? '<button class="btn pri" data-a="brk-bagi">Bagikan / Simpan</button>' : ''}<a class="btn ${bagi ? '' : 'pri'}" href="${url}" download="${esc(nama)}">Unduh</a><a class="btn" href="${url}" target="_blank" rel="noopener">Buka</a></div><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn gh" data-a="tutup">Tutup</button></div>`, { luar: true });
  }
  A['brk-bagi'] = async () => { const b = S._brk; if (!b) return; try { await navigator.share({ files: [b.file], title: b.nama }); tutup(); } catch (e) { if (!e || e.name !== 'AbortError') toast('Berbagi tidak tersedia di perangkat ini. Gunakan Unduh.', 'wr'); } };
  async function sibuk(el, teks, fn) { const t = el && el.innerHTML; if (el) { if (el.dataset.sibuk) return; el.dataset.sibuk = '1'; el.disabled = true; el.textContent = teks; } try { return await fn(); } finally { if (el) { el.disabled = false; el.innerHTML = t; delete el.dataset.sibuk; } } }
  // teks PDF memakai huruf standar (WinAnsi): ganti tanda khusus, buang karakter di luar jangkauan
  const txp = v => String(v == null ? '' : v).replace(/[\u2013\u2014]/g, '-').replace(/[\u00B7\u2022]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u00B5|\u03BC/g, 'u').replace(/\u2264/g, '<=').replace(/\u2265/g, '>=').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
  const namaTx = b => txp((b.uraian || '') + (b.size ? ' ' + b.size : ''));
  async function mulaiPdf(judul, baris) {
    await loadScript('vendor/jspdf.umd.min.js'); await loadScript('vendor/jspdf.plugin.autotable.min.js');
    const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' }), W = doc.internal.pageSize.getWidth(); let y = 17;
    doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(15, 23, 42); const jd = doc.splitTextToSize(txp(judul), W - 28); doc.text(jd, 14, y); y += jd.length * 6.4;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(71, 85, 105); baris.filter(Boolean).forEach(b => { doc.text(txp(b), 14, y); y += 5; });
    doc.setDrawColor(16, 185, 129); doc.setLineWidth(.6); doc.line(14, y, W - 14, y); return { doc, y: y + 7 };
  }
  function tabelPdf(doc, y, judul, kepala, isi, kolom) {
    if (y > 252) { doc.addPage(); y = 17; }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(15, 23, 42); doc.text(txp(judul), 14, y);
    doc.autoTable({ startY: y + 2.5, head: [kepala.map(txp)], body: isi.length ? isi.map(r => r.map(txp)) : [[{ content: 'Tidak ada data.', colSpan: kepala.length, styles: { halign: 'center', textColor: [100, 116, 139] } }]], theme: 'grid', showHead: 'everyPage', margin: { left: 14, right: 14, top: 17, bottom: 17 },
      styles: { font: 'helvetica', fontSize: 8, cellPadding: 1.6, lineColor: [203, 213, 225], lineWidth: .1, textColor: [15, 23, 42], overflow: 'linebreak', valign: 'middle' }, headStyles: { fillColor: [15, 23, 42], textColor: 255, fontStyle: 'bold' }, alternateRowStyles: { fillColor: [248, 250, 252] }, columnStyles: kolom || {}, didParseCell: h => { const k = (kolom || {})[h.column.index]; if (h.section === 'head' && k && k.halign) h.cell.styles.halign = k.halign; } });
    return doc.lastAutoTable.finalY + 8;
  }
  function teksPdf(doc, y, judul, isi) {
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(); if (y > H - 40) { doc.addPage(); y = 17; }
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(15, 23, 42); doc.text(txp(judul), 14, y); y += 5; doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(30, 41, 59);
    doc.splitTextToSize(txp(isi || '-'), W - 28).forEach(l => { if (y > H - 20) { doc.addPage(); y = 17; } doc.text(l, 14, y); y += 4.4; }); return y + 4;
  }
  function kakiPdf(doc) {
    const n = doc.getNumberOfPages(), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), kiri = (S.cfg.NAMA_APLIKASI || 'Instalasi Monitoring Project') + ' - dibuat ' + TGL(S.data.hari_ini);
    for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(100, 116, 139); doc.text(txp(kiri), 14, H - 8); doc.text('Halaman ' + i + ' dari ' + n, W - 14, H - 8, { align: 'right' }); }
  }
  const KN = { 1: { halign: 'right' }, 2: { halign: 'right' }, 3: { halign: 'right' }, 4: { halign: 'right' } };

  // ===================== LAPORAN MINGGUAN =====================
  const senin = s => { const n = Logika.hari(s); return Logika.teks(n - ((new Date(n * 864e5).getUTCDay() + 6) % 7)); };
  V.laporan = wajib(() => {
    const D = S.D, d = S.data; if (!D.baris.length) return needBQ(); const hi = d.hari_ini, awal = S.minggu || senin(hi), akhir = Logika.teks(Logika.hari(awal) + 6), k = D.kurva, lo = Logika.hari(k.mulai);
    const at = (arr, t) => { let i = Math.max(0, Math.min(k.n - 1, Logika.hari(t) - lo)); if (arr === k.realisasi && i > k.idxHariIni) i = k.idxHariIni; return arr[i] == null ? 0 : arr[i]; };
    const akhirEf = akhir > hi ? hi : akhir, prev = Logika.teks(Logika.hari(awal) - 1), rl = at(k.realisasi, akhirEf), rl0 = Logika.hari(awal) - 1 < lo ? 0 : at(k.realisasi, prev), rc = at(k.rencana, akhir), dev = Logika.bulat(rl - rc, 2);
    const cumA = Logika.kumulatif(d.log.filter(l => l[0] <= akhirEf)), cum0 = Logika.kumulatif(d.log.filter(l => l[0] < awal));
    const bab = D.babs.map(b => { const bs = D.barisByBab[b.id] || []; return { b, a: Logika.progresKelompok(bs, cumA), z: Logika.progresKelompok(bs, cum0) }; });
    const mg = {}; d.log.filter(l => l[0] >= awal && l[0] <= akhir).forEach(l => { mg[l[1]] = (mg[l[1]] || 0) + l[2]; });
    const pasang = Object.keys(mg).map(id => D.byId[id]).filter(Boolean).map(b => ({ b, q: mg[b.id], poin: mg[b.id] / b.qty * b.bobot_persen })).sort((x, y) => y.poin - x.poin).slice(0, 25);
    const datang = d.material.filter(m => m.tanggal >= awal && m.tanggal <= akhir), opn = d.opname.filter(o => o.tanggal >= awal && o.tanggal <= akhir), cat = d.laporan.find(x => x.minggu_awal === awal) || {};
    const ws = []; for (let t = senin(hi); t >= senin(k.mulai) && ws.length < 80; t = Logika.teks(Logika.hari(t) - 7)) ws.push(t);
    S._lap = { awal, akhir, rl, rl0, rc, dev, bab, pasang, datang, opn };
    return `<div class="row wrap noprint" style="margin-bottom:14px"><div><h1>Laporan Mingguan</h1><div class="sub">Dibuat otomatis dari data progres dan material.</div></div><div class="sp"></div><div class="fl" style="min-width:230px"><label for="lp-w">Minggu</label><select id="lp-w" data-i="minggu">${ws.map(t => `<option value="${t}" ${t === awal ? 'selected' : ''}>${TGL(t)} – ${TGL(Logika.teks(Logika.hari(t) + 6))}</option>`).join('')}</select></div><button class="btn" data-a="lap-pdf">${ic('download')}PDF</button><button class="btn" data-a="lap-xls">${ic('file')}Excel</button><button class="btn desk-only" data-a="cetak">Cetak</button></div>
    <div class="card"><h2>${esc(d.proyek.nama)}</h2><div class="sub">Laporan mingguan ${TGL(awal)} – ${TGL(akhir)}${d.proyek.bq_no ? ' · BQ ' + esc(d.proyek.bq_no) : ''}</div>
    <div class="grid g4" style="margin-top:14px"><div><div class="cap">Progres minggu ini</div><div class="num" style="font-size:24px">+${N(Math.max(0, rl - rl0), 2)} pp</div></div><div><div class="cap">Kumulatif realisasi</div><div class="num" style="font-size:24px">${P(rl)}</div></div><div><div class="cap">Kumulatif rencana</div><div class="num" style="font-size:24px">${P(rc)}</div></div><div><div class="cap">Deviasi</div><div class="num" style="font-size:24px">${dev > 0 ? '+' : ''}${N(dev, 2)} pp</div><div>${chipSt(Logika.status(dev, th()))}</div></div></div></div>
    <div class="card" style="margin-top:14px"><h3>Progres per bab</h3><div class="tw"><table><thead><tr><th>Bab</th><th class="n">Bobot</th><th class="n">Awal minggu</th><th class="n">Akhir minggu</th><th class="n">Naik</th></tr></thead><tbody>${bab.map(x => `<tr><td>Bab ${esc(x.b.bab)} · ${esc(x.b.uraian)}</td><td class="n num">${P(D.bobotBab[x.b.id])}</td><td class="n num">${P(x.z, 1)}</td><td class="n num">${P(x.a, 1)}</td><td class="n num">${x.a - x.z > 0.004 ? '+' + N(x.a - x.z, 1) : '-'}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card" style="margin-top:14px"><h3>Pemasangan minggu ini</h3><div class="tw"><table><thead><tr><th>Pekerjaan</th><th>Bab</th><th class="n">Terpasang</th><th class="n">Kontribusi (pp)</th></tr></thead><tbody>${pasang.map(x => `<tr><td>${namaB(x.b)}</td><td>${esc(x.b.bab)}</td><td class="n num">${N(x.q, 2)} ${esc(x.b.satuan)}</td><td class="n num">+${N(x.poin, 3)}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">Tidak ada pemasangan tercatat.</td></tr>'}</tbody></table></div></div>
    <div class="grid g2" style="margin-top:14px"><div class="card"><h3>Material datang</h3><div class="tw"><table><thead><tr><th>Tanggal</th><th>Material</th><th class="n">Qty</th><th>SJ</th></tr></thead><tbody>${datang.map(m => { const b = D.byId[m.wbs_id] || {}; return `<tr><td class="num">${TGL(m.tanggal)}</td><td>${namaB(b)}</td><td class="n num">${N(m.qty, 2)} ${esc(b.satuan)}</td><td>${esc(m.no_sj || '-')}</td></tr>`; }).join('') || '<tr><td colspan="4" class="empty">Tidak ada.</td></tr>'}</tbody></table></div></div>
    <div class="card"><h3>Stock opname</h3><div class="tw"><table><thead><tr><th>Tanggal</th><th>Material</th><th class="n">Selisih</th></tr></thead><tbody>${opn.map(o => { const b = D.byId[o.wbs_id] || {}; return `<tr><td class="num">${TGL(o.tanggal)}</td><td>${namaB(b)}</td><td class="n num">${o.selisih > 0 ? '+' : ''}${N(o.selisih, 2)}</td></tr>`; }).join('') || '<tr><td colspan="3" class="empty">Tidak ada.</td></tr>'}</tbody></table></div></div></div>
    <div class="card" style="margin-top:14px"><h3>Kendala dan rencana minggu depan</h3>${bisaTulis() ? `<div class="form" style="margin-top:8px"><div class="fl"><label for="lp-k">Kendala</label><textarea id="lp-k" data-i="lcat">${esc(cat.kendala || '')}</textarea></div><div class="fl"><label for="lp-r">Rencana minggu depan</label><textarea id="lp-r" data-i="lcat">${esc(cat.rencana || '')}</textarea></div></div><div class="row noprint" style="justify-content:flex-end;margin-top:10px"><button class="btn pri" data-a="lap-simpan">Simpan catatan</button></div>` : `<div class="form"><div><div class="cap">Kendala</div><p>${esc(cat.kendala || '-')}</p></div><div><div class="cap">Rencana minggu depan</div><p>${esc(cat.rencana || '-')}</p></div></div>`}</div>`;
  });
  I.minggu = el => { S.minggu = el.value; render(); }; I.lcat = () => { S.editing = true; };
  A['lap-simpan'] = async () => { const r = await gagal(() => kirim('laporan.simpanCatatan', { id: S.pid, minggu_awal: S._lap.awal, kendala: $('#lp-k').value, rencana: $('#lp-r').value })); if (r) { S.editing = false; toast('Catatan tersimpan.', 'ok'); render(); } };
  A.cetak = () => window.print();
  A['lap-pdf'] = async el => { const L = S._lap; if (!L) return; const D = S.D, d = S.data, cat = d.laporan.find(x => x.minggu_awal === L.awal) || {};
    await sibuk(el, 'Membuat PDF...', () => gagal(async () => {
      const { doc, y: y0 } = await mulaiPdf(d.proyek.nama, ['Laporan mingguan ' + TGL(L.awal) + ' - ' + TGL(L.akhir), d.proyek.bq_no ? 'BQ ' + d.proyek.bq_no : '']); let y = y0;
      y = tabelPdf(doc, y, 'Ringkasan', ['Progres minggu ini', 'Kumulatif realisasi', 'Kumulatif rencana', 'Deviasi', 'Status'], [['+' + N(Math.max(0, L.rl - L.rl0), 2) + ' pp', P(L.rl), P(L.rc), (L.dev > 0 ? '+' : '') + N(L.dev, 2) + ' pp', (ST[Logika.status(L.dev, th())] || ST.SESUAI)[0]]]);
      y = tabelPdf(doc, y, 'Progres per bab', ['Bab', 'Bobot', 'Awal minggu', 'Akhir minggu', 'Naik'], L.bab.map(x => ['Bab ' + x.b.bab + ' - ' + x.b.uraian, P(D.bobotBab[x.b.id]), P(x.z, 1), P(x.a, 1), x.a - x.z > 0.004 ? '+' + N(x.a - x.z, 1) : '-']), KN);
      y = tabelPdf(doc, y, 'Pemasangan minggu ini', ['Pekerjaan', 'Bab', 'Terpasang', 'Kontribusi (pp)'], L.pasang.map(x => [namaTx(x.b), x.b.bab, N(x.q, 2) + ' ' + x.b.satuan, '+' + N(x.poin, 3)]), { 1: { halign: 'center', cellWidth: 14 }, 2: { halign: 'right', cellWidth: 34 }, 3: { halign: 'right', cellWidth: 30 } });
      y = tabelPdf(doc, y, 'Material datang', ['Tanggal', 'Material', 'Qty', 'Surat jalan'], L.datang.map(m => { const b = D.byId[m.wbs_id] || {}; return [TGL(m.tanggal), namaTx(b), N(m.qty, 2) + ' ' + (b.satuan || ''), m.no_sj || '-']; }), { 0: { cellWidth: 24 }, 2: { halign: 'right', cellWidth: 32 }, 3: { cellWidth: 30 } });
      y = tabelPdf(doc, y, 'Stock opname', ['Tanggal', 'Material', 'Selisih'], L.opn.map(o => { const b = D.byId[o.wbs_id] || {}; return [TGL(o.tanggal), namaTx(b), (o.selisih > 0 ? '+' : '') + N(o.selisih, 2)]; }), { 0: { cellWidth: 24 }, 2: { halign: 'right', cellWidth: 30 } });
      y = teksPdf(doc, y, 'Kendala', cat.kendala); teksPdf(doc, y, 'Rencana minggu depan', cat.rencana); kakiPdf(doc);
      await unduhBerkas(doc.output('blob'), 'Laporan-Mingguan-' + L.awal + '.pdf'); })); };
  A['lap-xls'] = async el => { await sibuk(el, 'Membuat Excel...', () => gagal(async () => { await loadScript('vendor/xlsx.full.min.js'); const L = S._lap, D = S.D, wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Proyek', S.data.proyek.nama], ['Minggu', L.awal + ' s.d. ' + L.akhir], ['Realisasi kumulatif (%)', L.rl], ['Rencana kumulatif (%)', L.rc], ['Deviasi (pp)', L.dev], ['Progres minggu ini (pp)', Math.max(0, L.rl - L.rl0)]]), 'Ringkasan');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Bab', 'Uraian', 'Bobot (%)', 'Awal minggu (%)', 'Akhir minggu (%)']].concat(L.bab.map(x => [x.b.bab, x.b.uraian, +D.bobotBab[x.b.id].toFixed(4), +x.z.toFixed(2), +x.a.toFixed(2)]))), 'Per Bab');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Pekerjaan', 'Ukuran', 'Bab', 'Qty terpasang', 'Satuan', 'Kontribusi (pp)']].concat(L.pasang.map(x => [x.b.uraian, x.b.size, x.b.bab, x.q, x.b.satuan, +x.poin.toFixed(4)]))), 'Pemasangan');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Tanggal', 'Material', 'Ukuran', 'Qty', 'Satuan', 'Surat jalan']].concat(L.datang.map(m => { const b = D.byId[m.wbs_id] || {}; return [m.tanggal, b.uraian, b.size, m.qty, b.satuan, m.no_sj]; }))), 'Material Datang'); await unduhBerkas(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'Laporan-Mingguan-' + L.awal + '.xlsx'); })); };

  // ===================== BQ, JADWAL, SUPPLY, IMPOR =====================
  V.bq = wajib(() => {
    if (S.user.role === ROLE.MON) return noAkses(); const t = (admin() ? S.tab.bq : 'jadwal') || 'jadwal', ad = admin();
    const tabs = `<div class="tabs" role="tablist">${[['jadwal', 'Jadwal per Bab'], ...(ad ? [['supply', 'Supply Material'], ['impor', 'Impor BQ']] : [])].map(([k, l]) => `<button role="tab" aria-selected="${t === k}" class="${t === k ? 'on' : ''}" data-a="tab" data-k="bq" data-v="${k}">${l}</button>`).join('')}</div>`;
    const head = '<div style="margin-bottom:10px"><h1>BQ dan Jadwal</h1><div class="sub">Schedule dan target diatur per bab. Bobot dihitung otomatis dari RAB hasil impor BQ.</div></div>';
    if (t === 'impor') return head + tabs + imporHtml();
    if (!S.D.baris.length) return head + tabs + needBQ();
    return head + tabs + (t === 'supply' ? supplyHtml() : jadwalHtml());
  });
  AFTER.bq = () => { const t = (admin() ? S.tab.bq : 'jadwal') || 'jadwal'; if (t === 'jadwal' && S.D && S.D.baris.length) previewJd(); };
  // --- jadwal ---
  function jadwalHtml() {
    const D = S.D; S.jd = {}; D.babs.forEach(b => { S.jd[b.id] = { mulai: b.tgl_mulai || '', selesai: b.tgl_selesai || '', tipe: b.kurva_tipe || 'L' }; });
    const w = bisaTulis();
    return `<div class="card"><div class="tw"><table><thead><tr><th>Bab</th><th class="n">Bobot</th><th>Mulai</th><th>Selesai</th><th>Distribusi</th></tr></thead><tbody>${D.babs.map(b => `<tr><td>${babNama(b)}<div class="sub sm">${esc(b.uraian)}</div></td><td class="n num">${P(D.bobotBab[b.id])}${D.bobotBab[b.id] > 25 ? '<div class="chip wr" style="margin-top:4px">Bobot besar</div>' : ''}</td>
      <td><input type="date" value="${esc(b.tgl_mulai)}" data-i="jd" data-id="${b.id}" data-f="mulai" ${w ? '' : 'disabled'} aria-label="Mulai bab ${esc(b.bab)}" style="min-width:150px"></td><td><input type="date" value="${esc(b.tgl_selesai)}" data-i="jd" data-id="${b.id}" data-f="selesai" ${w ? '' : 'disabled'} aria-label="Selesai bab ${esc(b.bab)}" style="min-width:150px"></td>
      <td><select data-i="jd" data-id="${b.id}" data-f="tipe" ${w ? '' : 'disabled'} aria-label="Distribusi bab ${esc(b.bab)}" style="min-width:150px"><option value="L" ${b.kurva_tipe !== 'S' ? 'selected' : ''}>Linear</option><option value="S" ${b.kurva_tipe === 'S' ? 'selected' : ''}>S-shape</option></select></td></tr>`).join('')}</tbody></table></div>
      <div class="sub sm" style="margin:10px 0">Bab dengan bobot besar sebaiknya dipecah di berkas BQ menurut tahapan agar kurva rencana realistis. S-shape: laju lambat di awal dan akhir, cepat di tengah.</div>
      ${w ? '<div class="row" style="justify-content:flex-end"><button class="btn pri" data-a="jd-simpan">Simpan jadwal</button></div>' : ''}</div><div class="card" style="margin-top:14px"><h3>Pratinjau kurva rencana</h3>${legenda()}<div id="jd-prev"></div></div>`;
  }
  function previewJd() { const D = S.D; if (!S.jd) return; const k = Logika.hitungKurva({ babs: D.babs.map(b => ({ id: b.id, bobot: D.bobotBab[b.id], mulai: S.jd[b.id].mulai, selesai: S.jd[b.id].selesai, tipe: S.jd[b.id].tipe })), baris: D.baris, log: S.data.log, hariIni: S.data.hari_ini, mulaiProyek: S.data.proyek.tgl_mulai, selesaiProyek: S.data.proyek.tgl_selesai }), a = Logika.agregasi(k, 'M'); const el = $('#jd-prev'); if (el) { el.innerHTML = chartSVG(a, 'ch-jp', 260); pasangTip('ch-jp', a); } }
  I.jd = el => { const j = S.jd[el.dataset.id]; j[el.dataset.f] = el.value; S.editing = true; previewJd(); };
  A['jd-simpan'] = async () => {
    const babs = []; for (const b of S.D.babs) { const j = S.jd[b.id]; if (j.mulai && j.selesai && j.selesai < j.mulai) return toast('Bab ' + b.bab + ': tanggal selesai sebelum tanggal mulai.', 'er'); babs.push({ id: b.id, tgl_mulai: j.mulai, tgl_selesai: j.selesai, kurva_tipe: j.tipe }); }
    const r = await gagal(() => kirim('jadwal.simpan', { id: S.pid, babs })); if (r) { S.editing = false; toast('Jadwal tersimpan.', 'ok'); render(); }
  };
  // --- supply ---
  function supplyRows() { const D = S.D, f = S.sf || {}; let rs = D.baris.filter(b => (!f.bab || b.bab_id === f.bab) && (!f.sup || b.supply === f.sup) && (!f.q || (b.uraian + ' ' + b.size + ' ' + b.ket).toLowerCase().includes(f.q))); const n = rs.length; rs = rs.slice(0, 200); return { n, html: rs.map(b => `<tr><td style="width:36px"><input type="checkbox" data-i="spc" data-id="${b.id}" aria-label="Pilih baris"></td><td>${namaB(b)}${b.ket ? `<div class="sub sm">KET: ${esc(b.ket)}</div>` : ''}</td><td>${esc(b.bab)}</td><td class="n num">${N(b.qty, 2)} ${esc(b.satuan)}</td><td>${chipSup(b.supply)}</td><td class="n num">${P(b.bobot_persen, 3)}</td></tr>`).join('') }; }
  function supplyHtml() {
    const D = S.D, r = supplyRows(), cnt = { OWNER: 0, VENDOR: 0, JASA: 0 }; D.baris.forEach(b => { cnt[b.supply]++; });
    return `<div class="card"><div class="row wrap" style="margin-bottom:10px"><span class="chip">Owner ${cnt.OWNER}</span><span class="chip in">Vendor ${cnt.VENDOR}</span><span class="chip wr">Jasa murni ${cnt.JASA}</span><span class="sub sm">Vendor = progres barang + jasa. Owner dan Jasa = progres jasa saja. Perubahan menghitung ulang bobot seluruh proyek.</span></div>
    <div class="row wrap" style="margin-bottom:10px"><div class="fl" style="flex:1;min-width:200px"><label for="sp-b">Bab</label><select id="sp-b" data-i="spf"><option value="">Semua</option>${D.babs.map(b => `<option value="${b.id}" ${(S.sf || {}).bab === b.id ? 'selected' : ''}>Bab ${esc(b.bab)} · ${esc(b.uraian)}</option>`).join('')}</select></div><div class="fl" style="width:160px"><label for="sp-s">Supply</label><select id="sp-s" data-i="spf"><option value="">Semua</option><option value="OWNER">Owner</option><option value="VENDOR">Vendor</option><option value="JASA">Jasa murni</option></select></div><div class="fl" style="flex:1;min-width:180px"><label for="sp-q">Cari</label><input id="sp-q" type="search" data-i="spf"></div></div>
    <div class="tw" style="max-height:55vh"><table><thead><tr><th></th><th>Baris</th><th>Bab</th><th class="n">Qty</th><th>Supply</th><th class="n">Bobot</th></tr></thead><tbody id="sp-body">${r.html}</tbody></table></div><div class="sub sm" id="sp-n" style="margin:6px 0">${r.n} baris${r.n > 200 ? ' (menampilkan 200 pertama; persempit filter)' : ''}</div>
    <div class="row wrap"><button class="btn sm" data-a="sp-semua">Pilih semua yang tampil</button><div class="sp"></div><select id="sp-set" style="width:170px" aria-label="Supply baru"><option value="OWNER">Jadikan Owner</option><option value="VENDOR">Jadikan Vendor</option><option value="JASA">Jadikan Jasa murni</option></select><button class="btn pri" data-a="sp-terap">Terapkan</button></div></div>`;
  }
  I.spf = () => { S.sf = { bab: $('#sp-b').value, sup: $('#sp-s').value, q: $('#sp-q').value.toLowerCase().trim() }; const r = supplyRows(); $('#sp-body').innerHTML = r.html; $('#sp-n').textContent = r.n + ' baris' + (r.n > 200 ? ' (menampilkan 200 pertama; persempit filter)' : ''); };
  A['sp-semua'] = () => $$('[data-i="spc"]').forEach(c => { c.checked = true; });
  A['sp-terap'] = async () => { const ids = $$('[data-i="spc"]').filter(c => c.checked).map(c => c.dataset.id); if (!ids.length) return toast('Pilih baris terlebih dahulu.', 'er'); const sup = $('#sp-set').value;
    if (!await konfirmasi('Ubah supply?', `${ids.length} baris akan diubah. Bobot seluruh proyek dihitung ulang dan progres yang sudah ada ikut menyesuaikan.`, 'Ubah supply')) return; const r = await gagal(() => api('wbs.ubahSupply', { id: S.pid, ids, supply: sup })); if (r) { toast(r.berubah + ' baris diubah.', 'ok'); await muatProyek(S.pid, true); render(); } };
  // --- impor ---
  function listMasalah(arr, judul, kelas) { if (!arr.length) return ''; const g = {}; arr.forEach(x => { (g[x.kode] = g[x.kode] || []).push(x); }); return `<div class="card" style="margin-top:12px"><h3>${judul} (${arr.length})</h3>${Object.keys(g).sort().map(k => `<details ${kelas === 'er' ? 'open' : ''}><summary><span class="chip ${kelas}">${k}</span> ${g[k].length} temuan</summary><ul class="sm">${g[k].slice(0, 15).map(x => `<li>${esc(x.pesan)}</li>`).join('')}${g[k].length > 15 ? `<li class="mut">… dan ${g[k].length - 15} lainnya</li>` : ''}</ul></details>`).join('')}</div>`; }
  function imporHtml() {
    const im = S.imp || {}, p = S.data.proyek, h = im.hasil;
    let o = `<div class="card"><h3>1. Pilih berkas BQ (Excel)</h3><p class="sub">Siapkan berkas sesuai panduan di bawah. Pemeriksaan dilakukan di perangkat Anda sebelum data dikirim.</p><div class="row wrap"><input type="file" id="imp-f" accept=".xlsx,.xls,.xlsm" data-i="impfile" style="max-width:420px"><button class="btn" data-a="imp-templat">${ic('download')}Unduh templat BQ</button></div>${p.ada_bq ? '<div class="chip wr" style="margin-top:10px;text-transform:none;white-space:normal">Proyek ini sudah memiliki BQ. Mengimpor ulang hanya dapat dilakukan bila belum ada data progres atau material.</div>' : ''}`;
    if (im.grup && im.grup.length > 1) o += `<h4 style="margin:14px 0 6px">Beberapa BQ terdeteksi, pilih yang diimpor:</h4>${im.grup.map((g, i) => `<label class="row li"><input type="radio" name="imp-g" value="${i}" data-i="imppilih" ${im.pilih === i ? 'checked' : ''}><span><b>${esc(g.bq_no)}</b><span class="sub sm" style="display:block">${esc(g.meta.nama || '')} · lembar ${esc(g.sheet)} · kolom ${g.blok.map(b => b.kolomAwal).join(', ')}</span></span></label>`).join('')}`;
    o += '</div>';
    if (h) {
      const sup = h.supply;
      o += `<div class="card" style="margin-top:12px"><h3>2. Hasil pemeriksaan</h3><div class="sub" style="margin-bottom:10px">${esc(h.meta.nama || '')} · ${esc(h.meta.lokasi || '')} · ${esc(h.meta.owner || '')} · BQ ${esc(h.meta.bq_no || '-')}</div>
      <div class="grid g4"><div><div class="cap">Baris pekerjaan</div><div class="num" style="font-size:22px">${N(h.nBaris)}</div></div><div><div class="cap">Total RAB</div><div class="num" style="font-size:22px">${RP(h.total)}</div></div><div><div class="cap">Galat</div><div class="num" style="font-size:22px;color:${h.galat.length ? 'var(--er)' : 'var(--ok)'}">${h.galat.length}</div></div><div><div class="cap">Peringatan</div><div class="num" style="font-size:22px">${h.peringatan.length}</div></div></div>
      <div class="row wrap sm" style="margin:12px 0"><span class="chip">Owner ${sup.OWNER[0]} baris · ${RP(sup.OWNER[1])}</span><span class="chip in">Vendor ${sup.VENDOR[0]} baris · ${RP(sup.VENDOR[1])}</span><span class="chip wr">Jasa murni ${sup.JASA[0]} baris · ${RP(sup.JASA[1])}</span>${sup.TANPA_HARGA[0] ? `<span class="chip er">Tanpa harga ${sup.TANPA_HARGA[0]}</span>` : ''}</div>
      <div class="tw"><table><thead><tr><th>Kategori</th><th>Bab</th><th>Uraian</th><th class="n">Baris</th><th class="n">Nilai RAB</th><th class="n">Bobot</th><th>Status</th></tr></thead><tbody>${h.ringkasBab.map(b => `<tr><td>${esc(b.kategori)}</td><td>${esc(b.bab)}</td><td>${esc(b.uraian)}</td><td class="n num">${b.baris}</td><td class="n num">${N(b.nilai)}</td><td class="n num">${P(b.bobot)}</td><td><span class="chip ${b.status === 'OK' ? 'ok' : b.status === 'GALAT' ? 'er' : 'wr'}">${b.status === 'OK' ? 'Siap' : b.status === 'GALAT' ? 'Ada galat' : 'Peringatan'}</span></td></tr>`).join('')}</tbody></table></div></div>${listMasalah(h.galat, 'Galat: harus diperbaiki di Excel', 'er')}${listMasalah(h.peringatan, 'Peringatan: periksa lalu lanjutkan bila sudah sesuai', 'wr')}${h.info.length ? `<div class="card" style="margin-top:12px"><h3>Informasi</h3><ul class="sm">${h.info.map(x => `<li>${esc(x.pesan)}</li>`).join('')}</ul></div>` : ''}
      <div class="card" style="margin-top:12px"><h3>3. Simpan ke proyek</h3>${h.galat.length ? '<div class="chip er" style="text-transform:none;white-space:normal">Perbaiki semua galat di berkas Excel, lalu pilih berkas lagi.</div>' : '<p class="sub">Semua pemeriksaan wajib lulus. Setelah disimpan, atur jadwal per bab.</p>'}<div class="row" style="justify-content:flex-end"><button class="btn pri" id="imp-simpan" data-a="imp-simpan" ${h.galat.length ? 'disabled' : ''}>${ic('upload')}Simpan BQ ke proyek</button></div></div>`;
    }
    return o + `<details class="card" style="margin-top:12px"><summary><b>Panduan penyiapan berkas BQ</b></summary><div class="sm col" style="margin-top:8px"><div><b>Tata letak:</b> header proyek (Proyek, Lokasi, Pemilik, Bq No), judul kolom <i>No, Jenis Pekerjaan, Size, Sat., Qty, Harga Satuan (Material, Upah), Jumlah (Material, Upah), Jumlah Harga, KET</i>. Hierarki: MEKANIK/ELEKTRIK, Bab romawi (I, II...), sub bab huruf (A, B...), item bernomor, baris ukuran, baris spesifikasi diawali tanda minus.</div><div><b>Wajib (galat bila salah):</b> qty dan harga berupa angka murni; satuan terisi; setiap baris punya harga (Elektrik juga, tanpa kata Terlampir); rumus qty × harga = jumlah; Sub Total sama dengan jumlah barisnya; JUMLAH TOTAL memuat semua bab; setiap baris berada di bawah judul bab; satu BQ per blok.</div><div><b>Supply:</b> harga material terisi = Vendor. Harga material kosong dan KET memuat <b>${esc(S.cfg.KATA_KUNCI_OWNER || 'Mat. GT')}</b> = Owner. Harga material kosong tanpa kata kunci = jasa murni.</div><div><b>Saran:</b> pecah bab bernilai lebih dari 25% dan baris lebih dari 5% menjadi tahapan terukur; hindari sel gabungan di kolom data; samakan penulisan satuan.</div></div></details>`;
  }
  I.impfile = async el => {
    const f = el.files[0]; if (!f) return; const im = S.imp = { nama: f.name };
    await gagal(async () => { await loadScript('vendor/xlsx.full.min.js'); await loadScript('bq-parser.js'); const buf = await f.arrayBuffer(); im.grup = BQ.baca(new Uint8Array(buf)).grup; if (!im.grup.length) throw new Error('Judul BILL OF QUANTITY tidak ditemukan pada berkas ini. Periksa panduan penyiapan berkas.'); if (im.grup.length === 1) { im.pilih = 0; im.hasil = BQ.urai(im.grup[0].M, im.grup[0], { kataKunciOwner: S.cfg.KATA_KUNCI_OWNER }); } });
    render();
  };
  I.imppilih = el => { const im = S.imp; im.pilih = +el.value; const g = im.grup[im.pilih]; im.hasil = BQ.urai(g.M, g, { kataKunciOwner: S.cfg.KATA_KUNCI_OWNER }); render(); };
  A['imp-simpan'] = async el => {
    const h = S.imp.hasil, p = S.data.proyek; if (!h || h.galat.length) return;
    if (p.ada_bq && !await konfirmasi('Ganti BQ proyek?', 'BQ yang ada akan diganti seluruhnya oleh berkas ini, termasuk jadwal per bab.', 'Ganti BQ', true)) return;
    const rows = h.nodes, ukuran = 150, jml = Math.ceil(rows.length / ukuran); el.disabled = true;
    try { for (let i = 0; i < jml; i++) { el.textContent = `Mengunggah ${i + 1}/${jml}...`; await api('bq.simpanPotongan', { id: S.pid, n: i, rows: rows.slice(i * ukuran, (i + 1) * ukuran), bq_no: h.meta.bq_no }, { timeout: 120000 }); }
      el.textContent = 'Menghitung bobot...'; const r = await api('bq.finalisasi', { id: S.pid, meta: h.meta, scope: h.scope, dibulatkan: h.dibulatkan, bq_no: h.meta.bq_no }, { timeout: 120000 });
      terapkanBoot(await api('auth.boot')); isiProyek(); S.imp = null; S.tab.bq = 'jadwal'; await muatProyek(S.pid, true); toast(`BQ tersimpan: ${r.baris} baris, total ${RP(r.total)}. Atur jadwal per bab.`, 'ok'); render();
    } catch (e) { toast('Impor gagal: ' + e.message + ' Anda dapat mengulang impor.', 'er'); el.disabled = false; el.textContent = 'Simpan BQ ke proyek'; }
  };
  A['imp-templat'] = async () => { await gagal(async () => {
    await loadScript('vendor/xlsx.full.min.js'); const r = (n, v) => { const a = new Array(14).fill(''); Object.keys(v).forEach(k => { a[+k] = v[k]; }); return a; }, f = (v, fm) => ({ t: 'n', v, f: fm });
    const rows = [r(0, { 0: 'BILL OF QUANTITY' }), r(0, { 0: 'Proyek', 3: 'Nama Proyek Anda' }), r(0, { 0: 'Lokasi', 3: 'Lokasi proyek' }), r(0, { 0: 'Pemilik', 3: 'Nama pemilik' }), r(0, { 0: 'Bq No', 3: 'NOMOR-BQ (Rev.00)' }), [], r(0, { 0: 'No', 1: 'Jenis Pekerjaan', 5: 'Size', 6: 'Sat.', 7: 'Qty', 8: 'HARGA SATUAN', 10: 'JUMLAH SATUAN', 12: 'JUMLAH HARGA (RP)', 13: 'KET' }), r(0, { 8: 'MATERIAL', 9: 'UPAH', 10: 'MATERIAL', 11: 'UPAH' }),
      r(0, { 1: 'MEKANIK' }), r(0, { 0: 'I', 1: 'PEKERJAAN PIPA' }),
      r(0, { 0: 1, 1: 'Pipa PPR', 5: '25 mm', 6: 'Mtr', 7: 100, 8: 15000, 9: 8000, 10: f(1500000, 'H12*I12'), 11: f(800000, 'H12*J12'), 12: f(2300000, 'K12+L12') }), r(0, { 1: '- Merk: Contoh, tekanan PN-20' }),
      r(0, { 5: '32 mm', 6: 'Mtr', 7: 50, 8: 20000, 9: 9000, 10: f(1000000, 'H14*I14'), 11: f(450000, 'H14*J14'), 12: f(1450000, 'K14+L14') }),
      r(0, { 0: 2, 1: 'Pemasangan pompa (material milik owner)', 6: 'Set', 7: 1, 9: 5000000, 10: f(0, 'H15*I15'), 11: f(5000000, 'H15*J15'), 12: f(5000000, 'K15+L15'), 13: S.cfg.KATA_KUNCI_OWNER || 'Mat. GT' }),
      r(0, { 3: 'Sub Total', 10: f(2500000, 'SUM(K12:K15)'), 11: f(6250000, 'SUM(L12:L15)'), 12: f(8750000, 'SUM(M12:M15)') }),
      r(0, { 1: 'ELEKTRIK' }), r(0, { 0: 'II', 1: 'PEKERJAAN KABEL' }), r(0, { 0: 1, 1: 'Kabel NYY 4x10', 5: '4x10 mm', 6: 'Mtr', 7: 80, 8: 90000, 9: 12000, 10: f(7200000, 'H19*I19'), 11: f(960000, 'H19*J19'), 12: f(8160000, 'K19+L19') }),
      r(0, { 3: 'Sub Total', 10: f(7200000, 'SUM(K19:K19)'), 11: f(960000, 'SUM(L19:L19)'), 12: f(8160000, 'SUM(M19:M19)') }), r(0, { 3: 'JUMLAH TOTAL', 10: f(9700000, 'K16+K20'), 11: f(7210000, 'L16+L20'), 12: f(16910000, 'M16+M20') })];
    const ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = [{ wch: 6 }, { wch: 40 }, { wch: 4 }, { wch: 10 }, { wch: 4 }, { wch: 12 }, { wch: 8 }, { wch: 8 }, { wch: 14 }, { wch: 14 }, { wch: 16 }, { wch: 16 }, { wch: 18 }, { wch: 12 }];
    const pd = XLSX.utils.aoa_to_sheet([['PANDUAN SINGKAT'], ['1. Jangan ubah judul kolom dan susunan kolom pada lembar BQ.'], ['2. Kategori (MEKANIK/ELEKTRIK) huruf kapital; bab pakai angka romawi; sub bab huruf kapital tunggal; item bernomor; baris ukuran tanpa nomor.'], ['3. Qty dan harga harus angka. Setiap baris wajib berharga (tanpa kata Terlampir).'], ['4. Material milik owner: kosongkan harga material dan isi KET dengan kata kunci Owner (bawaan: Mat. GT).'], ['5. Sub Total dan JUMLAH TOTAL memakai rumus SUM; JUMLAH TOTAL harus memuat semua bab.'], ['6. Pecah bab bernilai lebih dari 25% dan baris lebih dari 5% menjadi tahapan terukur.']]);
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'BQ'); XLSX.utils.book_append_sheet(wb, pd, 'Panduan'); XLSX.writeFile(wb, 'Templat-BQ.xlsx'); }); };

  // ===================== PROYEK / PENGGUNA / PENGATURAN / AKUN =====================
  V.proyek = () => { if (!admin()) return noAkses(); return `<div class="row wrap" style="margin-bottom:14px"><h1>Kelola Proyek</h1><div class="sp"></div><button class="btn pri" data-a="pr-form" data-id="">${ic('plus')}Proyek baru</button></div><div class="card pad0"><div class="tw"><table><thead><tr><th>Proyek</th><th>Periode</th><th>Status</th><th class="n">Realisasi</th><th></th></tr></thead><tbody>${S.proyek.map(p => `<tr><td><b>${esc(p.nama)}</b><div class="sub sm">${esc(p.kode || '')} ${esc(p.lokasi || '')}</div></td><td class="sm">${p.tgl_mulai ? TGL(p.tgl_mulai) + ' – ' + TGL(p.tgl_selesai) : '-'}</td><td><span class="chip ${p.status === 'ARSIP' ? '' : 'ok'}">${p.status === 'ARSIP' ? 'Arsip' : 'Aktif'}</span></td><td class="n num">${p.ada_bq ? P(p.ringkas.realisasi, 1) : '-'}</td><td class="tr" style="white-space:nowrap"><button class="btn sm" data-a="pr-form" data-id="${p.id}">Ubah</button> <button class="btn sm gh" data-a="pr-arsip" data-id="${p.id}" data-s="${p.status}">${p.status === 'ARSIP' ? 'Aktifkan' : 'Arsipkan'}</button> <button class="btn sm dgo" data-a="pr-hapus" data-id="${p.id}">${ic('trash')}Hapus</button></td></tr>`).join('') || '<tr><td colspan="5" class="empty">Belum ada proyek.</td></tr>'}</tbody></table></div></div>`; };
  A['pr-form'] = el => { const p = S.proyek.find(x => x.id === el.dataset.id) || {}; modal(`<h3>${p.id ? 'Ubah proyek' : 'Proyek baru'}</h3><div class="form"><div class="fl full"><label for="p-n">Nama proyek *</label><input id="p-n" value="${esc(p.nama || '')}"></div><div class="fl"><label for="p-k">Kode</label><input id="p-k" value="${esc(p.kode || '')}"></div><div class="fl"><label for="p-l">Lokasi</label><input id="p-l" value="${esc(p.lokasi || '')}"></div><div class="fl"><label for="p-o">Pemilik (owner)</label><input id="p-o" value="${esc(p.owner || '')}"></div><div class="fl"><label for="p-c">Kontraktor</label><input id="p-c" value="${esc(p.kontraktor || '')}"></div><div class="fl"><label for="p-m">Tanggal mulai</label><input type="date" id="p-m" value="${esc(p.tgl_mulai || '')}"></div><div class="fl"><label for="p-s">Tanggal selesai</label><input type="date" id="p-s" value="${esc(p.tgl_selesai || '')}"></div></div><div class="sub sm" style="margin-top:8px">Lokasi dan pemilik dapat terisi otomatis dari header BQ bila dikosongkan.</div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Batal</button><button class="btn pri" id="p-ok">Simpan</button></div>`);
    $('#p-ok').onclick = async () => { const r = await gagal(() => api('proyek.simpan', { id: p.id, nama: $('#p-n').value, kode: $('#p-k').value, lokasi: $('#p-l').value, owner: $('#p-o').value, kontraktor: $('#p-c').value, tgl_mulai: $('#p-m').value, tgl_selesai: $('#p-s').value }, { timeout: 90000 })); if (r) { tutup(); terapkanBoot(await api('auth.boot')); isiProyek(); if (!p.id) { toast('Proyek dibuat. Impor BQ pada menu BQ dan Jadwal.', 'ok'); S.tab.bq = 'impor'; await muatProyek(r.id, true); go('bq'); } else { toast('Proyek diperbarui.', 'ok'); render(); } } }; };
  A['pr-hapus'] = el => { const p = S.proyek.find(x => x.id === el.dataset.id); if (!p) return;
    modal(`<h3>Hapus proyek permanen?</h3><div style="margin-bottom:10px"><b>${esc(p.nama)}</b></div><div class="hint-bahaya" style="margin-bottom:12px">Seluruh data proyek ini ikut terhapus: BQ dan bobot, jadwal, progres, material datang, opname, laporan mingguan, daftar akses, serta foto dan surat jalan di Drive (dipindah ke Sampah Drive, dapat dipulihkan sekitar 30 hari). Tindakan ini tidak dapat dibatalkan dari aplikasi. Bila hanya ingin menyembunyikan proyek, gunakan <b>Arsipkan</b>.</div><div class="fl full"><label for="h-n">Ketik nama proyek persis untuk mengonfirmasi</label><input id="h-n" autocomplete="off" placeholder="${esc(p.nama)}"></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Batal</button><button class="btn dg" id="h-ok" disabled>Hapus permanen</button></div>`);
    const ok = $('#h-ok'), inp = $('#h-n'); inp.oninput = () => { ok.disabled = inp.value.trim() !== String(p.nama).trim(); };
    ok.onclick = async () => { if (ok.disabled) return; ok.disabled = true; ok.textContent = 'Menghapus...'; const r = await gagal(() => api('proyek.hapus', { id: p.id, konfirmasi: inp.value }, { timeout: 90000 })); if (!r) { ok.textContent = 'Hapus permanen'; ok.disabled = false; return; }
      tutup(); try { await kv.del('b:' + p.id); } catch (e) { } const lama = S.pid === p.id; terapkanBoot(await api('auth.boot')); isiProyek();
      if (lama) { try { localStorage.removeItem('imp_pid'); } catch (e) { } S.pid = null; S.data = null; S.D = null; await pilihAwal(); }
      toast('Proyek dan databasenya dihapus.', 'ok'); render(); }; };
  A['pr-arsip'] = async el => { const ars = el.dataset.s !== 'ARSIP'; if (!await konfirmasi(ars ? 'Arsipkan proyek?' : 'Aktifkan proyek?', ars ? 'Proyek menjadi hanya-baca.' : 'Proyek dapat diubah kembali.', 'Ya', false)) return; const r = await gagal(() => api('proyek.arsip', { id: el.dataset.id, arsip: ars })); if (r) { terapkanBoot(await api('auth.boot')); isiProyek(); render(); } };
  V.pengguna = () => admin() ? `<div class="row wrap" style="margin-bottom:14px"><h1>Pengguna</h1><div class="sp"></div><button class="btn pri" data-a="us-form" data-id="">${ic('plus')}Pengguna baru</button></div><div class="card pad0"><div class="tw" id="us-list"><div class="empty sub">Memuat...</div></div></div>` : noAkses();
  const chipUser = x => x.status === 'AKTIF' ? '<span class="chip ok">Aktif</span>' : x.status === 'MENUNGGU' ? '<span class="chip wr">Menunggu</span>' : '<span class="chip">Nonaktif</span>';
  AFTER.pengguna = async () => { if (!admin()) return; const u = await gagal(() => api('user.list')); if (!u) return; S.users = u; const el = $('#us-list'); if (!el) return; const nunggu = u.filter(x => x.status === 'MENUNGGU').length;
    el.innerHTML = `${nunggu ? `<div class="chip wr" style="margin:10px;text-transform:none">${nunggu} akun Monitoring menunggu persetujuan</div>` : ''}<table><thead><tr><th>Nama</th><th>Username</th><th>Peran</th><th>Status</th><th>Asal</th><th>Terakhir masuk</th><th></th></tr></thead><tbody>${u.map(x => `<tr><td><b>${esc(x.nama)}</b><div class="sub sm">${esc(x.instansi || x.email || '')}</div></td><td class="num sm">${esc(x.username)}</td><td>${({ ADMIN: 'Admin', SITE_ENGINEER: 'Site Engineer', MONITORING: 'Monitoring' })[x.role]}</td><td>${chipUser(x)}</td><td class="sm">${x.dibuat_via === 'DAFTAR' ? 'Daftar sendiri' : 'Dibuat Admin'}</td><td class="sm">${esc(String(x.terakhir_login || '-').slice(0, 16))}</td><td class="tr" style="white-space:nowrap">${x.status === 'MENUNGGU' ? `<button class="btn sm pri" data-a="us-setuju" data-id="${x.id}">Setujui</button> <button class="btn sm gh" data-a="us-tolak" data-id="${x.id}">Tolak</button> ` : ''}<button class="btn sm" data-a="us-form" data-id="${x.id}">Ubah</button></td></tr>`).join('')}</tbody></table>`; };
  A['us-setuju'] = async el => { if (await gagal(() => api('user.setujui', { id: el.dataset.id }))) { toast('Akun disetujui.', 'ok'); AFTER.pengguna(); } };
  A['us-tolak'] = async el => { if (!await konfirmasi('Tolak pendaftaran?', 'Akun akan dinonaktifkan.', 'Tolak', true)) return; if (await gagal(() => api('user.setujui', { id: el.dataset.id, tolak: true }))) { toast('Pendaftaran ditolak.', 'ok'); AFTER.pengguna(); } };
  A['us-form'] = el => { const u = (S.users || []).find(x => x.id === el.dataset.id) || {}; modal(`<h3>${u.id ? 'Ubah pengguna' : 'Pengguna baru'}</h3><div class="form"><div class="fl"><label for="u-n">Nama *</label><input id="u-n" value="${esc(u.nama || '')}"></div><div class="fl"><label for="u-u">Username atau email *</label><input id="u-u" value="${esc(u.username || '')}" autocapitalize="off"></div><div class="fl"><label for="u-e">Email</label><input id="u-e" type="email" value="${esc(u.email || '')}"></div><div class="fl"><label for="u-i">Instansi</label><input id="u-i" value="${esc(u.instansi || '')}"></div><div class="fl"><label for="u-r">Peran</label><select id="u-r">${[['SITE_ENGINEER', 'Site Engineer'], ['MONITORING', 'Monitoring'], ['ADMIN', 'Admin']].map(([k, l]) => `<option value="${k}" ${u.role === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div class="fl"><label for="u-s">Status</label><select id="u-s"><option value="AKTIF" ${!u.status || u.status === 'AKTIF' ? 'selected' : ''}>Aktif</option><option value="NONAKTIF" ${u.status === 'NONAKTIF' ? 'selected' : ''}>Nonaktif</option><option value="MENUNGGU" ${u.status === 'MENUNGGU' ? 'selected' : ''}>Menunggu persetujuan</option></select></div><div class="fl full"><label for="u-p">${u.id ? 'Sandi baru (kosongkan bila tidak diubah)' : 'Sandi awal *'}</label><input id="u-p" type="text" autocomplete="off" placeholder="minimal 8 karakter"><span class="hint">Cadangan: Admin dapat membuatkan akun Monitoring di sini bila pendaftaran mandiri ditutup.</span></div></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Batal</button><button class="btn pri" id="u-ok">Simpan</button></div>`);
    $('#u-ok').onclick = async () => { const r = await gagal(() => api('user.simpan', { id: u.id, nama: $('#u-n').value, username: $('#u-u').value, email: $('#u-e').value, instansi: $('#u-i').value, role: $('#u-r').value, status: $('#u-s').value, sandi: $('#u-p').value })); if (r) { tutup(); toast('Pengguna disimpan.', 'ok'); AFTER.pengguna(); } }; };
  V.pengaturan = () => { if (!admin()) return noAkses(); const t = S.tab.pengaturan || 'umum'; return `<h1 style="margin-bottom:10px">Pengaturan dan Audit</h1><div class="tabs">${[['umum', 'Pengaturan'], ['audit', 'Audit Log']].map(([k, l]) => `<button class="${t === k ? 'on' : ''}" data-a="tab" data-k="pengaturan" data-v="${k}">${l}</button>`).join('')}</div><div id="pg-isi"><div class="empty sub">Memuat...</div></div>`; };
  AFTER.pengaturan = async () => {
    if (!admin()) return; const t = S.tab.pengaturan || 'umum', el = $('#pg-isi');
    if (t === 'audit') { const a = await gagal(() => api('audit.list', {})); if (!a || !$('#pg-isi')) return; $('#pg-isi').innerHTML = `<div class="card pad0"><div class="tw" style="max-height:70vh"><table><thead><tr><th>Waktu</th><th>Pengguna</th><th>Aksi</th><th>Entitas</th><th>Detail</th></tr></thead><tbody>${a.map(x => `<tr><td class="num sm">${esc(x.waktu)}</td><td>${esc(x.user)}</td><td>${esc(x.aksi)}</td><td>${esc(x.entitas)}</td><td class="sm">${esc((x.data_baru || x.data_lama || '').slice(0, 120))}</td></tr>`).join('')}</tbody></table></div></div>`; return; }
    const c = await gagal(() => api('pengaturan.get')); if (!c || !$('#pg-isi')) return; const sl = (k, l, o) => `<div class="fl"><label for="s-${k}">${l}</label><select id="s-${k}" data-k="${k}">${o.map(([v, t]) => `<option value="${v}" ${c[k] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`; const fl = (k, l, h, t) => `<div class="fl"><label for="s-${k}">${l}</label><input id="s-${k}" data-k="${k}" ${t || ''} value="${esc(c[k])}"><span class="hint">${h || ''}</span></div>`;
    $('#pg-isi').innerHTML = `<div class="card"><div class="form">${fl('NAMA_APLIKASI', 'Nama aplikasi', '')}${fl('KATA_KUNCI_OWNER', 'Kata kunci supply Owner (kolom KET)', 'Pisahkan beberapa kata dengan koma. Bawaan: Mat. GT')}${fl('MUNDUR_HARI', 'Batas tanggal mundur input (hari)', 'Berlaku untuk Site Engineer', 'type=number min=0')}<div class="fl"><label for="s-LIHAT_NILAI_NONADMIN">Nilai rupiah untuk non-Admin</label><select id="s-LIHAT_NILAI_NONADMIN" data-k="LIHAT_NILAI_NONADMIN"><option value="0" ${c.LIHAT_NILAI_NONADMIN !== '1' ? 'selected' : ''}>Disembunyikan</option><option value="1" ${c.LIHAT_NILAI_NONADMIN === '1' ? 'selected' : ''}>Ditampilkan</option></select></div>${fl('TH_CEPAT', 'Ambang Lebih cepat (pp ≥)', '', 'type=number')}${fl('TH_WAJAR', 'Ambang Sesuai jadwal (pp ≥)', '', 'type=number')}${fl('TH_TERLAMBAT', 'Ambang Terlambat (pp ≥), di bawahnya Kritis', '', 'type=number')}${fl('LONJAKAN_POIN', 'Peringatan lonjakan progres bab (poin)', '', 'type=number min=1')}${sl('MON_DAFTAR', 'Pendaftaran mandiri Monitoring', [['BUKA', 'Buka (langsung aktif)'], ['SETUJU', 'Perlu persetujuan Admin'], ['TUTUP', 'Tutup']])}${fl('MON_KODE', 'Kode pendaftaran Monitoring (opsional)', 'Bila diisi, calon Monitoring wajib memasukkan kode ini. Bagikan hanya kepada pihak yang berhak.')}</div><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn pri" data-a="pg-simpan">Simpan pengaturan</button></div></div>`;
  };
  A['pg-simpan'] = async () => { const nilai = {}; $$('#pg-isi [data-k]').forEach(e => { nilai[e.dataset.k] = e.value; }); const r = await gagal(() => api('pengaturan.simpan', { nilai })); if (r) { terapkanBoot(await api('auth.boot')); toast('Pengaturan disimpan.', 'ok'); turunan(); } };
  A.akun = () => { modal(`<h3>Akun</h3><div class="sub" style="margin-bottom:6px">${esc(S.user.nama)} · ${esc(S.user.username)}</div><div class="sub sm" style="margin-bottom:12px">Aplikasi V${VERSI_APP} <button class="btn sm gh" data-a="segarkan">Segarkan aplikasi</button></div><h4>Ubah sandi</h4><div class="form" style="margin-top:8px"><div class="fl"><label for="a-l">Sandi lama</label><input id="a-l" type="password" autocomplete="current-password"></div><div class="fl"><label for="a-b">Sandi baru (min. 8 karakter)</label><input id="a-b" type="password" autocomplete="new-password"></div></div><h4 style="margin-top:18px">Email pemulihan sandi</h4><div class="sub sm" style="margin-top:4px">Kode lupa sandi dikirim ke email ini.</div><div class="form" style="margin-top:8px"><div class="fl"><label for="a-e">Email</label><input id="a-e" type="email" autocomplete="email" autocapitalize="off" value="${esc(S.user.email || '')}"></div><div class="fl"><label for="a-ep">Sandi saat ini</label><input id="a-ep" type="password" autocomplete="current-password"></div><div class="row" style="justify-content:flex-end"><button class="btn" id="a-em">Simpan email</button></div></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-a="tutup">Tutup</button><button class="btn pri" id="a-ok">Ubah sandi</button></div>`); $('#a-ok').onclick = async () => { const r = await gagal(() => api('auth.ubahSandi', { lama: $('#a-l').value, baru: $('#a-b').value })); if (r) { tutup(); toast('Sandi diubah.', 'ok'); } };
    $('#a-em').onclick = async () => { const r = await gagal(() => api('auth.setEmail', { email: $('#a-e').value, sandi: $('#a-ep').value })); if (r) { S.user.email = r.email; $('#a-ep').value = ''; toast(r.email ? 'Email pemulihan disimpan.' : 'Email pemulihan dihapus.', 'ok'); } }; };
  A.keluar = () => keluar(false);
  A.go = el => go(el.dataset.v); A.buka = el => { muatProyek(el.dataset.id, true); go('dashboard'); };
  A.lainnya = () => { const rest = menuUser().filter(m => !BOTTOM().includes(m[0])); modal(`<h3>Menu lainnya</h3><div class="list">${rest.map(m => `<button class="nv" data-a="go-tutup" data-v="${m[0]}" style="min-height:48px">${ic(m[2])}${m[1]}</button>`).join('')}${terpasang() ? '' : `<button class="nv" data-a="pasang" style="min-height:48px">${ic('download')}Pasang Aplikasi</button>`}<button class="nv" data-a="akun" style="min-height:48px">${ic('users')}Akun</button><button class="nv" data-a="keluar" style="min-height:48px">${ic('logout')}Keluar</button></div>`, { luar: true }); };
  A['go-tutup'] = el => { tutup(); go(el.dataset.v); };
  A.tema = () => { const g = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', g); try { localStorage.setItem('imp_tema', g); } catch (e) { } };
  // ===================== PASANG APLIKASI (PWA) =====================
  const UA_ = navigator.userAgent || '';
  let _baruTerpasang = false; // diset saat 'appinstalled': tab browser yang sama tidak perlu lagi menawarkan Pasang
  const terpasang = () => { try { return _baruTerpasang || (window.matchMedia && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches)) || navigator.standalone === true; } catch (e) { return false; } };
  const platform = () => /iPhone|iPad|iPod/i.test(UA_) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/i.test(UA_) ? 'android' : 'desktop';
  const peramban = () => {
    if (/FBAN|FBAV|Instagram|Line\/|MicroMessenger|WhatsApp|Snapchat|TikTok|musical_ly|GSA\/|; wv\)|\bwv\b/i.test(UA_)) return 'inapp';
    if (/CriOS/i.test(UA_)) return 'chrome-ios'; if (/FxiOS/i.test(UA_)) return 'firefox-ios'; if (/EdgiOS/i.test(UA_)) return 'edge-ios';
    if (/SamsungBrowser/i.test(UA_)) return 'samsung'; if (/Edg\//i.test(UA_)) return 'edge'; if (/Firefox/i.test(UA_)) return 'firefox'; if (/OPR\//i.test(UA_)) return 'opera';
    if (/Chrome/i.test(UA_)) return 'chrome'; if (/Safari/i.test(UA_)) return 'safari'; return 'lain'; };
  const pasangTutup = () => { try { return Date.now() - Number(localStorage.getItem('imp_pasang_x') || 0) < 7 * 864e5; } catch (e) { return false; } };
  const kartuPasang = () => terpasang() || pasangTutup() ? '' : `<div class="pasang-kartu" id="kartu-pasang"><div style="flex:1;min-width:0"><b>Pasang aplikasi</b><div class="sub sm">Buka dari layar utama: lebih cepat dan layar penuh.</div></div><button class="btn sm pri" data-a="pasang" type="button">Pasang</button><button class="btn sm gh" data-a="pasang-tutup" type="button" aria-label="Sembunyikan">${ic('x')}</button></div>`;
  function segarkanPasang() { const t = terpasang(), b = $('#btn-pasang'); if (b) b.classList.toggle('hide', t); const k = $('#kartu-pasang'); if (k && t) k.remove(); }
  A['pasang-tutup'] = () => { try { localStorage.setItem('imp_pasang_x', String(Date.now())); } catch (e) { } const k = $('#kartu-pasang'); if (k) k.remove(); };
  A['salin-tautan'] = async el => { const u = location.origin + location.pathname; try { await navigator.clipboard.writeText(u); toast('Tautan disalin. Tempel di browser Chrome atau Safari.', 'ok'); } catch (e) { toast(u, 'wr'); } };
  const IKON_BAGI = '<svg class="ic" style="display:inline;vertical-align:-4px" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  function panduanPasang() {
    const p = platform(), b = peramban(); let judul = 'Pasang aplikasi', isi = '', catatan = '';
    if (b === 'inapp') { judul = 'Buka di browser dulu'; isi = '<p>Anda membuka aplikasi dari dalam aplikasi lain (WhatsApp, Instagram, dll.), yang tidak bisa memasang aplikasi.</p><p>Salin tautan, lalu buka di <b>' + (p === 'ios' ? 'Safari' : 'Chrome') + '</b> dan ketuk <b>Pasang</b> lagi.</p><div class="row" style="justify-content:flex-end"><button class="btn pri" data-a="salin-tautan" type="button">Salin tautan</button></div>'; }
    else if (p === 'ios') {
      const safari = b === 'safari';
      isi = `<ol class="langkah"><li>Ketuk tombol <b>Bagikan</b> ${IKON_BAGI} ${safari ? '(di bilah bawah iPhone, atau bilah atas iPad)' : '(atau menu <b>···</b>)'}.</li><li>Gulir, pilih <b>Tambah ke Layar Utama</b>.</li><li>Ketuk <b>Tambah</b>.</li></ol>${safari ? '' : '<p class="sub sm">Bila pilihan itu tidak ada, buka tautan ini di <b>Safari</b>.</p>'}`;
      catatan = 'Setelah terpasang, <b>buka dari ikon di layar utama</b> dan masuk sekali lagi (iPhone menyimpan data aplikasi terpisah dari Safari). Tab Safari lama boleh ditutup.';
    } else if (p === 'android') {
      isi = b === 'samsung' ? '<ol class="langkah"><li>Ketuk menu <b>☰</b> di bawah.</li><li>Pilih <b>Tambahkan halaman ke</b>, lalu <b>Layar utama</b>.</li><li>Ketuk <b>Tambah</b>.</li></ol>' : b === 'firefox' ? '<ol class="langkah"><li>Ketuk menu <b>⋮</b>.</li><li>Pilih <b>Instal</b>.</li><li>Ketuk <b>Tambah ke layar utama</b>.</li></ol>' : '<ol class="langkah"><li>Ketuk menu <b>⋮</b> di kanan atas Chrome.</li><li>Pilih <b>Instal aplikasi</b> (atau <b>Tambahkan ke layar utama</b>).</li><li>Ketuk <b>Instal</b>.</li></ol>';
      catatan = 'Bila pilihan tidak muncul, buka tautan ini di <b>Chrome</b> dan muat ulang halaman.';
    } else {
      isi = b === 'safari' ? '<ol class="langkah"><li>Di menu <b>File</b>, pilih <b>Tambahkan ke Dock</b>.</li></ol>' : (b === 'chrome' || b === 'edge') ? '<ol class="langkah"><li>Klik ikon <b>Pasang</b> di ujung kanan bilah alamat.</li><li>Atau menu <b>⋮</b> › <b>Simpan dan bagikan</b> › <b>Instal halaman sebagai aplikasi</b> (Edge: <b>Aplikasi</b> › <b>Instal situs ini sebagai aplikasi</b>).</li></ol>' : '<p>Browser ini belum mendukung pemasangan. Gunakan <b>Chrome</b> atau <b>Edge</b>.</p>';
    }
    modal(`<h3>${judul}</h3>${isi}${catatan ? '<p class="sub sm" style="margin-top:10px">' + catatan + '</p>' : ''}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-a="tutup" type="button">Mengerti</button></div>`, { luar: true });
  }
  A.pasang = async () => {
    const e = window.__pasang;
    if (e) { window.__pasang = null; try { e.prompt(); const r = await e.userChoice; if (r && r.outcome === 'accepted') { toast('Memasang aplikasi...', 'ok'); _baruTerpasang = true; const k = $('#kartu-pasang'); if (k) k.remove(); } } catch (x) { panduanPasang(); } segarkanPasang(); return; }
    panduanPasang();
  };
  window.addEventListener('appinstalled', () => { window.__pasang = null; _baruTerpasang = true; segarkanPasang(); const k = $('#kartu-pasang'); if (k) k.remove(); toast('Aplikasi terpasang. Buka dari layar utama.', 'ok'); });
  window.addEventListener('imp-pasang', segarkanPasang);
  try { matchMedia('(display-mode: standalone)').addEventListener('change', segarkanPasang); } catch (e) { }
  A.antrean = async () => { const q = await Q.all(); modal(`<h3>Antrean pengiriman</h3><div class="sub sm" style="margin-bottom:8px">Data yang dicatat saat offline dikirim otomatis begitu koneksi kembali.</div>${q.length ? `<div class="list">${q.map(x => `<div class="li"><div class="sp"><b>${esc(x.label || x.action)}</b><div class="sub sm">${new Date(x.waktu).toLocaleString('id-ID')}${x.galat ? `<div style="color:var(--er)">Ditolak server: ${esc(x.galat)}</div>` : ''}</div></div>${x.galat ? `<button class="btn sm dg" data-a="q-hapus" data-id="${x.id}">Hapus</button>` : '<span class="chip in">Menunggu</span>'}</div>`).join('')}</div>` : '<div class="empty sub">Tidak ada antrean.</div>'}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-a="tutup">Tutup</button><button class="btn pri" data-a="q-kirim">Kirim sekarang</button></div>`); };
  A['q-hapus'] = async el => { await Q.del(+el.dataset.id); tutup(); await terapkanAntrean(); A.antrean(); };
  A['q-kirim'] = async () => { tutup(); if (!navigator.onLine) return toast('Masih offline.', 'wr'); await flushAntrean(); toast('Antrean diproses.', 'ok'); };

  // ===================== inisialisasi =====================
  document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || !A[el.dataset.a]) return; A[el.dataset.a](el, e); });
  ['input', 'change'].forEach(tp => document.addEventListener(tp, e => { const el = e.target.closest('[data-i]'); if (!el || !I[el.dataset.i]) return; const diskrit = el.tagName === 'SELECT' || ['file', 'date', 'checkbox', 'radio'].includes(el.type); if ((tp === 'change') !== diskrit) return; I[el.dataset.i](el, e); }));
  window.addEventListener('hashchange', () => { const v = (location.hash || '').slice(1); if (S.user && v && v !== S.view) go(v, false); });
  window.addEventListener('online', () => { updSync(); flushAntrean(); if (S.pid) muatProyek(S.pid, true); segarkanDaftar(); });
  window.addEventListener('offline', updSync);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cekVersi(); if (document.visibilityState === 'visible' && S.user && navigator.onLine && !S.editing) { flushAntrean(); muatProyek(S.pid); segarkanDaftar(); } });
  setInterval(() => { if (document.visibilityState === 'visible') segarkanDaftar(); }, 30000);
  window.addEventListener('pageshow', e => { if (e.persisted) { cekVersi(); segarkanDaftar(); segarkanPasang(); } }); // iOS memulihkan halaman dari memori
  function mata() { // tombol tampil/sembunyi pada semua kolom sandi (login, daftar, reset, akun, form pengguna)
    document.querySelectorAll('input[type=password]:not([data-mata])').forEach(i => {
      i.dataset.mata = '1'; i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.setAttribute('spellcheck', 'false');
      const w = document.createElement('span'); w.className = 'pw'; i.parentNode.insertBefore(w, i); w.appendChild(i);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'eye'; b.setAttribute('aria-label', 'Tampilkan sandi'); b.setAttribute('aria-pressed', 'false'); b.innerHTML = ic('eye');
      b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
      b.onclick = () => { const lihat = i.type === 'password'; i.type = lihat ? 'text' : 'password'; b.innerHTML = ic(lihat ? 'eyeoff' : 'eye'); b.setAttribute('aria-label', lihat ? 'Sembunyikan sandi' : 'Tampilkan sandi'); b.setAttribute('aria-pressed', String(lihat)); };
      w.appendChild(b);
    });
  }
  new MutationObserver(() => { if (document.querySelector('input[type=password]:not([data-mata])')) mata(); }).observe(document.body, { childList: true, subtree: true }); mata(); // microtask: tombol muncul bersamaan dengan kolomnya, tanpa kedip
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__pasang = e; segarkanPasang(); });
  async function cekVersi(paksa) { // bandingkan versi di GitHub Pages dengan versi yang sedang berjalan
    const t = Date.now(); if (!paksa && S.verCek && t - S.verCek < 5 * 60e3) return; S.verCek = t;
    try { const r = await fetch('version.json?t=' + t, { cache: 'no-store' }); if (!r.ok) return; const j = await r.json(); if (j.versi && j.versi !== VERSI_APP) bannerUpdate(); } catch (e) { }
  }
  A.segarkan = async () => { try { if ('serviceWorker' in navigator) (await navigator.serviceWorker.getRegistrations()).forEach(r => r.unregister()); if (window.caches) (await caches.keys()).forEach(k => caches.delete(k)); } catch (e) { } location.reload(); };
  function bannerUpdate() { if (S.banner) return; S.banner = true; const d = document.createElement('div'); d.className = 'toast'; d.style.cursor = 'pointer'; d.textContent = 'Versi baru tersedia. Ketuk untuk memperbarui.'; d.onclick = () => A.segarkan(); $('#toasts').appendChild(d); }
  async function init() {
    try { const t = localStorage.getItem('imp_tema') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); document.documentElement.setAttribute('data-theme', t); } catch (e) { }
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(reg => { reg.addEventListener('updatefound', () => { const nw = reg.installing; if (nw) nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) bannerUpdate(); }); }); }).catch(() => { });
    cekVersi(true); bacaToken(); if (!S.token) return tampilLogin();
    try { await mulai(true); } catch (e) { if (e.code === 'AUTH') tampilLogin('Sesi berakhir. Silakan masuk kembali.'); else if (!S.user) tampilLogin(e.message); }
  }
  init();
})();
