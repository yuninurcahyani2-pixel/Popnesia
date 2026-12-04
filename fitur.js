// ============================================================
// FITUR TAMBAHAN POPNESIA — Suka, Simpan, Komentar, Bagikan
// File ini berdiri sendiri. Tidak mengubah kode lain di website.
// ============================================================
(function () {
  "use strict";

  // ===== PENGATURAN (boleh diubah) =====
  // Komentar untuk SEMUA pembaca memakai Giscus (gratis, lewat GitHub Discussions).
  // Isi keempat kolom di bawah ini setelah menyiapkannya di https://giscus.app
  // Selama masih kosong, komentar hanya tersimpan di browser pembaca itu sendiri.
  const GISCUS = { repo: "", repoId: "", category: "", categoryId: "" };
  // Jumlah suka untuk SEMUA pembaca memakai layanan yang sama dengan jumlah pembaca:
  // isi VIEWS_WORKSPACE di script.js dengan nama workspace CounterAPI Anda.
  // =====================================

  const KEY_SIMPAN = "popnesia-simpan", KEY_SUKA = "popnesia-suka", KEY_KOM = "popnesia-komentar:";
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const baca = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const tulis = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const dialog = $("#article-dialog");
  const cariArtikel = (id) => ARTIKEL.find((a) => a.id === id);
  let idAktif = null, timerPesan = null;

  const svg = (isi, u = 18) => `<svg viewBox="0 0 24 24" width="${u}" height="${u}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;
  const IKON = {
    suka: (u) => svg('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>', u),
    simpan: (u) => svg('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>', u),
    komentar: (u) => svg('<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/>', u),
    bagikan: (u) => svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>', u)
  };

  // ---------- Pesan kecil di dalam jendela berita ----------
  function pesan(teks) {
    const p = $("#aksi-pesan"); if (!p) return;
    p.textContent = teks; clearTimeout(timerPesan);
    timerPesan = setTimeout(() => { p.textContent = ""; }, 3500);
  }

  // ---------- Jumlah suka bersama (opsional, lewat CounterAPI) ----------
  const adaLayanan = () => typeof VIEWS_WORKSPACE !== "undefined" && !!VIEWS_WORKSPACE && typeof siapkanViews === "function";
  const angka = (res) => { const d = res && res.data !== undefined ? res.data : res; const n = typeof d === "number" ? d : d && (d.count ?? d.value ?? d.up_count); return typeof n === "number" ? n : 0; };
  async function jumlahSuka(id) {
    if (!adaLayanan()) return null;
    try {
      const c = await siapkanViews(); if (!c) return null;
      const [s, b] = await Promise.all([c.get("suka-" + id).catch(() => 0), c.get("batal-" + id).catch(() => 0)]);
      return Math.max(0, angka(s) - angka(b));
    } catch (e) { return null; }
  }
  const setJumlah = (id, n) => { const j = $("#aksi-suka-jml"); if (j && id === idAktif) j.textContent = n == null ? "" : String(n); };

  // ---------- Bangun tampilan ----------
  function bangunBar() {
    const bar = el("div", "aksi-bar"); bar.id = "aksi-bar";
    bar.innerHTML =
      `<button type="button" class="aksi-btn" id="aksi-suka" aria-pressed="false">${IKON.suka()}<span class="aksi-label">Suka</span><span class="aksi-jml" id="aksi-suka-jml"></span></button>` +
      `<button type="button" class="aksi-btn" id="aksi-simpan" aria-pressed="false">${IKON.simpan()}<span class="aksi-label">Simpan</span></button>` +
      `<button type="button" class="aksi-btn" id="aksi-komentar">${IKON.komentar()}<span class="aksi-label">Komentar</span><span class="aksi-jml" id="aksi-kom-jml"></span></button>` +
      `<span class="aksi-share"><button type="button" class="aksi-btn" id="aksi-bagikan" aria-haspopup="true" aria-expanded="false">${IKON.bagikan()}<span class="aksi-label">Bagikan</span></button><div class="aksi-menu" id="aksi-menu" hidden></div></span>` +
      `<span class="aksi-pesan" id="aksi-pesan" role="status" aria-live="polite"></span>`;
    return bar;
  }
  function bangunKomentar() {
    const s = el("section", "kom-box"); s.id = "kom-box";
    s.appendChild(el("h3", "kom-judul", "Komentar"));
    const isi = el("div"); isi.id = "kom-isi"; s.appendChild(isi);
    return s;
  }

  // ---------- Suka & Simpan ----------
  function segarkanAksi() {
    const sk = $("#aksi-suka"), sm = $("#aksi-simpan"); if (!sk) return;
    sk.setAttribute("aria-pressed", String(baca(KEY_SUKA, []).includes(idAktif)));
    sm.setAttribute("aria-pressed", String(baca(KEY_SIMPAN, []).includes(idAktif)));
    $("#aksi-suka-jml").textContent = "";
    const id = idAktif; jumlahSuka(id).then((n) => setJumlah(id, n));
    $("#aksi-menu").hidden = true; $("#aksi-bagikan").setAttribute("aria-expanded", "false");
  }
  async function ubahSuka() {
    const id = idAktif, daftar = baca(KEY_SUKA, []), sudah = daftar.includes(id);
    tulis(KEY_SUKA, sudah ? daftar.filter((x) => x !== id) : [...daftar, id]);
    $("#aksi-suka").setAttribute("aria-pressed", String(!sudah));
    pesan(sudah ? "Suka dibatalkan." : "Terima kasih, Anda menyukai artikel ini.");
    if (adaLayanan()) {
      try { const c = await siapkanViews(); if (c) await c.up((sudah ? "batal-" : "suka-") + id); } catch (e) {}
      setJumlah(id, await jumlahSuka(id));
    }
  }
  function ubahSimpan() {
    const id = idAktif, daftar = baca(KEY_SIMPAN, []), sudah = daftar.includes(id);
    tulis(KEY_SIMPAN, sudah ? daftar.filter((x) => x !== id) : [id, ...daftar]);
    $("#aksi-simpan").setAttribute("aria-pressed", String(!sudah));
    pesan(sudah ? "Dihapus dari artikel tersimpan." : "Artikel disimpan. Buka lewat ikon penanda di bagian atas halaman.");
    perbaruiBadge();
  }

  // ---------- Bagikan ----------
  const tautan = (id) => location.href.split("#")[0].split("?")[0] + "#artikel-" + id;
  function salinTeks(teks) {
    const cadangan = () => {
      const t = el("textarea"); t.value = teks; t.setAttribute("readonly", ""); t.style.cssText = "position:absolute;left:-9999px";
      $("#aksi-menu").appendChild(t); t.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} t.remove(); return ok;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(teks).then(() => true, () => cadangan());
    return Promise.resolve(cadangan());
  }
  function isiMenu() {
    const a = cariArtikel(idAktif), u = tautan(idAktif), t = a.judul + " — Popnesia";
    const m = $("#aksi-menu"); m.replaceChildren();
    const item = (label, fn) => { const b = el("button", "aksi-menu-item", label); b.type = "button"; b.addEventListener("click", fn); m.appendChild(b); };
    const buka = (href) => () => { window.open(href, "_blank", "noopener"); m.hidden = true; };
    if (navigator.share) item("Bagikan lewat perangkat…", () => { navigator.share({ title: t, text: a.ringkasan, url: u }).catch(() => {}); m.hidden = true; });
    item("WhatsApp", buka("https://wa.me/?text=" + encodeURIComponent(t + "\n" + u)));
    item("Facebook", buka("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(u)));
    item("X (Twitter)", buka("https://twitter.com/intent/tweet?text=" + encodeURIComponent(t) + "&url=" + encodeURIComponent(u)));
    item("Telegram", buka("https://t.me/share/url?url=" + encodeURIComponent(u) + "&text=" + encodeURIComponent(t)));
    item("Salin tautan", () => salinTeks(u).then((ok) => { m.hidden = true; $("#aksi-bagikan").setAttribute("aria-expanded", "false"); pesan(ok ? "Tautan artikel disalin." : "Tautan: " + u); }));
  }
  function ubahMenu() {
    const m = $("#aksi-menu"), buka = m.hidden;
    if (buka) isiMenu();
    m.hidden = !buka; $("#aksi-bagikan").setAttribute("aria-expanded", String(buka));
  }

  // ---------- Komentar ----------
  const modeGiscus = () => !!(GISCUS.repo && GISCUS.repoId && GISCUS.category && GISCUS.categoryId);
  const jamKom = (iso) => { const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); };
  const setKomJml = (n) => { const j = $("#aksi-kom-jml"); if (j) j.textContent = n ? String(n) : ""; };
  function renderKomentar() {
    const isi = $("#kom-isi"); if (!isi) return; isi.replaceChildren();
    if (modeGiscus()) {
      const wrap = el("div", "giscus-wrap"); isi.appendChild(wrap);
      const sc = document.createElement("script"); sc.src = "https://giscus.app/client.js";
      Object.entries({ "data-repo": GISCUS.repo, "data-repo-id": GISCUS.repoId, "data-category": GISCUS.category, "data-category-id": GISCUS.categoryId, "data-mapping": "specific", "data-term": idAktif, "data-strict": "0", "data-reactions-enabled": "1", "data-emit-metadata": "0", "data-input-position": "top", "data-theme": document.documentElement.dataset.theme === "dark" ? "dark" : "light", "data-lang": "id", crossorigin: "anonymous" }).forEach(([k, v]) => sc.setAttribute(k, v));
      sc.async = true; wrap.appendChild(sc); setKomJml(0); return;
    }
    const id = idAktif, daftar = baca(KEY_KOM + id, []);
    isi.appendChild(el("p", "kom-catatan", "Komentar di bawah tersimpan di browser ini saja dan belum tampil untuk pembaca lain."));
    const f = el("form", "kom-form");
    f.innerHTML = '<input type="text" id="kom-nama" maxlength="40" placeholder="Nama Anda" aria-label="Nama" required><textarea id="kom-teks" maxlength="500" placeholder="Tulis komentar Anda..." aria-label="Komentar" required></textarea><button type="submit">Kirim komentar</button>';
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = $("#kom-nama").value.trim(), teks = $("#kom-teks").value.trim(); if (!nama || !teks) return;
      const baru = [{ nama, teks, waktu: new Date().toISOString() }, ...baca(KEY_KOM + id, [])];
      tulis(KEY_KOM + id, baru); renderKomentar(); pesan("Komentar terkirim.");
    });
    isi.appendChild(f);
    if (!daftar.length) isi.appendChild(el("p", "kom-kosong", "Belum ada komentar. Jadilah yang pertama."));
    daftar.forEach((k, i) => {
      const it = el("div", "kom-item"), meta = el("div", "kom-meta");
      meta.appendChild(el("b", null, k.nama)); meta.appendChild(el("span", null, jamKom(k.waktu)));
      const h = el("button", "kom-hapus", "Hapus"); h.type = "button";
      h.addEventListener("click", () => { const l = baca(KEY_KOM + id, []); l.splice(i, 1); tulis(KEY_KOM + id, l); renderKomentar(); });
      meta.appendChild(h); it.appendChild(meta); it.appendChild(el("p", "kom-teks", k.teks)); isi.appendChild(it);
    });
    setKomJml(daftar.length);
  }

  // ---------- Daftar artikel tersimpan ----------
  function perbaruiBadge() {
    const b = $("#simpan-badge"); if (!b) return;
    const n = baca(KEY_SIMPAN, []).filter((id) => cariArtikel(id)).length;
    b.textContent = String(n); b.hidden = n === 0;
  }
  function bukaTersimpan() {
    let d = $("#simpan-dialog");
    if (!d) {
      d = el("dialog", "article-dialog info-dialog simpan-dialog"); d.id = "simpan-dialog";
      d.innerHTML = '<button class="dialog-close" id="simpan-close" aria-label="Tutup">×</button><span class="category">Tersimpan</span><h2>Artikel Tersimpan</h2><div id="simpan-isi"></div>';
      document.body.appendChild(d);
      $("#simpan-close").addEventListener("click", () => d.close());
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    }
    const isi = $("#simpan-isi"); isi.replaceChildren();
    const daftar = baca(KEY_SIMPAN, []).map(cariArtikel).filter(Boolean);
    if (!daftar.length) isi.appendChild(el("p", "kom-kosong", "Belum ada artikel tersimpan. Tekan tombol Simpan di dalam artikel untuk menyimpannya di sini."));
    daftar.forEach((a) => {
      const row = el("div", "simpan-item");
      const buka = el("button", "simpan-buka"); buka.type = "button";
      const im = el("img"); im.src = a.foto; im.alt = ""; im.loading = "lazy"; im.addEventListener("error", () => { im.style.visibility = "hidden"; });
      const tx = el("span", "simpan-teks");
      tx.appendChild(el("span", "category", a.kategori)); tx.appendChild(el("strong", null, a.judul));
      buka.appendChild(im); buka.appendChild(tx);
      buka.addEventListener("click", () => { d.close(); window.bukaArtikel(a.id); });
      const hapus = el("button", "kom-hapus", "Hapus"); hapus.type = "button";
      hapus.addEventListener("click", () => { tulis(KEY_SIMPAN, baca(KEY_SIMPAN, []).filter((x) => x !== a.id)); perbaruiBadge(); bukaTersimpan(); });
      row.appendChild(buka); row.appendChild(hapus); isi.appendChild(row);
    });
    if (typeof d.showModal === "function" && !d.open) d.showModal();
  }
  function pasangTombolHeader() {
    const aksi = $(".top-actions"); if (!aksi || $("#simpan-toggle")) return;
    const b = el("button", "simpan-toggle"); b.type = "button"; b.id = "simpan-toggle"; b.setAttribute("aria-label", "Artikel tersimpan");
    b.innerHTML = IKON.simpan(20) + '<span class="simpan-badge" id="simpan-badge" hidden></span>';
    const tema = $("#theme-toggle"); aksi.insertBefore(b, tema || aksi.firstChild);
    b.addEventListener("click", bukaTersimpan); perbaruiBadge();
  }

  // ---------- Pasang ke jendela berita ----------
  function pasangEvent() {
    $("#aksi-suka").addEventListener("click", ubahSuka);
    $("#aksi-simpan").addEventListener("click", ubahSimpan);
    $("#aksi-bagikan").addEventListener("click", ubahMenu);
    $("#aksi-komentar").addEventListener("click", () => { const k = $("#kom-box"); if (k) k.scrollIntoView({ behavior: "smooth", block: "start" }); const t = $("#kom-teks"); if (t) setTimeout(() => t.focus({ preventScroll: true }), 350); });
    document.addEventListener("click", (e) => { const m = $("#aksi-menu"); if (m && !m.hidden && !e.target.closest(".aksi-share")) { m.hidden = true; $("#aksi-bagikan").setAttribute("aria-expanded", "false"); } });
  }
  function pasangFitur(id) {
    if (!cariArtikel(id)) return;
    idAktif = id;
    if (!$("#aksi-bar")) { $("#dialog-views").after(bangunBar()); $("#dialog-sources").after(bangunKomentar()); pasangEvent(); }
    segarkanAksi(); renderKomentar();
  }

  pasangTombolHeader();
  if (typeof window.bukaArtikel === "function") {
    const asli = window.bukaArtikel;
    window.bukaArtikel = function (id) { const hasil = asli.apply(this, arguments); pasangFitur(id); return hasil; };
  }
  if (dialog && dialog.open && location.hash.startsWith("#artikel-")) pasangFitur(location.hash.slice(9));
})();
