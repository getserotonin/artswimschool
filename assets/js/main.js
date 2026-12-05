// =========================================================
// 1. KONFIGURASI & DATA UTAMA
// =========================================================
const CONFIG = {
  ADMIN_WA: "6281234567890",
  APPS_SCRIPT_POST_URL: "",

  DATA_KOLAM: [
    {
      id: "anven",
      nama: "Anven Waterpark",
      area: "Cipaisan, Purwakarta",
      jadwal: "Rabu & Jumat (15.30 – 17.30 WIB) • Sabtu & Minggu (08.00 – 11.00 WIB)",
      catatan: "Tersedia kolam dangkal anak dan kolam latihan dewasa dengan area tunggu teduh.",
      gambar: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Anven+Waterpark+Purwakarta",
      optionValue: "Anven Waterpark (Cipaisan)"
    },
    {
      id: "awb",
      nama: "Anugerah Waterpark (AWB)",
      area: "Cibening - Bungursari, Purwakarta",
      jadwal: "Selasa & Kamis (15.30 – 17.30 WIB) • Sabtu & Minggu (08.00 – 11.00 WIB)",
      catatan: "Area kolam luas, nyaman untuk kelas grup pemula maupun privat.",
      gambar: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Anugerah+Waterpark+Bunder+Purwakarta",
      optionValue: "Anugerah Waterpark / AWB (Cibening)"
    },
    {
      id: "greenvalley",
      nama: "Green Valley",
      area: "Cimaung, Purwakarta",
      jadwal: "Jumat (15.30 – 17.30 WIB) • Minggu (08.00 – 11.00 WIB)",
      catatan: "Suasana asri dengan akses parkir kendaraan yang mudah.",
      gambar: "https://images.unsplash.com/photo-1562771379-eafdca7a02f8?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Green+Valley+Waterpark+Purwakarta",
      optionValue: "Green Valley (Cimaung)"
    },
    {
      id: "armed",
      nama: "Sthira Yudha (Armed)",
      area: "Sadang, Purwakarta",
      jadwal: "Rabu & Sabtu (15.30 – 17.30 WIB) • Minggu (08.00 – 11.00 WIB)",
      catatan: "Kolam standar latihan untuk tingkat pemula, lanjutan, hingga pembinaan prestasi.",
      gambar: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Kolam+Renang+Sthira+Yudha+Purwakarta",
      optionValue: "Sthira Yudha Resimen Armed (Sadang)"
    },
    {
      id: "jta",
      nama: "Jaya Tirta Abadi (JTA)",
      area: "Bojong - Sawit, Purwakarta",
      jadwal: "Sabtu & Minggu (08.30 – 11.30 WIB)",
      catatan: "Melayani peserta dari wilayah Bojong, Sawit, Darangdan, dan sekitarnya.",
      gambar: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Jaya+Tirta+Abadi+Bojong+Purwakarta",
      optionValue: "Jaya Tirta Abadi / JTA (Bojong)"
    }
  ],

  DATA_PELATIH: [
    {
      nama: "Coach Fachri",
      peran: "Head Coach & Koordinator",
      highlight: "Spesialis Pembinaan Prestasi, 4 Gaya Renang & Polo Air",
      deskripsi: "Berpengalaman membina atlet pemula hingga kejuaraan daerah serta menyusun kurikulum bertahap.",
      tags: ["Akuatik Indonesia", "Prestasi & Polo Air"],
      homebase: "Armed & Anven",
      foto: ""
    },
    {
      nama: "Coach Rea",
      peran: "Pelatih Aqua Exercise & Terapi",
      highlight: "Spesialis Hydrotherapy, Kebugaran Dewasa & Kelas Anak",
      deskripsi: "Fokus pada pemulihan gerak di air, kebugaran lansia, serta pendampingan anak usia dini.",
      tags: ["Aqua Exercise", "Terapi Air"],
      homebase: "Anven & AWB",
      foto: ""
    },
    {
      nama: "Coach Dani",
      peran: "Pelatih Teknik Dasar & Transisi",
      highlight: "Spesialis Teknik Pernapasan, Meluncur & Gaya Bebas",
      deskripsi: "Pendekatan terstruktur dan komunikatif membantu siswa menguasai koordinasi gerak dengan cepat.",
      tags: ["Basic & Transisi", "Swim Teacher"],
      homebase: "AWB & Green Valley",
      foto: ""
    },
    {
      nama: "Coach Dini",
      peran: "Pelatih Pemula & Water Confidence",
      highlight: "Spesialis Pendampingan Anak Pemula & Kelas Inklusi",
      deskripsi: "Sabar membangun rasa percaya diri anak yang takut air melalui metode bermain yang aman.",
      tags: ["Water Confidence", "Ramah Anak"],
      homebase: "Anven & JTA",
      foto: ""
    }
  ],

  EVENT_TERDEKAT: {
    aktif: true,
    autoPopupOnLoad: true,
    badge: "Pendaftaran Dibuka • Event Terdekat",
    judul: "ArtSwim Fun Swim & Internal Challenge 2027",
    tanggal: "Minggu, 24 Januari 2027",
    waktu: "07.30 WIB – Selesai",
    lokasi: "Kolam Renang Sthira Yudha (Armed), Sadang – Purwakarta",
    deskripsi: "Ajang uji nyali, evaluasi teknik, dan pengumpulan medali bagi siswa pemula hingga lanjutan. Tersedia kategori papan luncur (kickboard) khusus pemula agar anak berani tampil.",
    kategoriUmur: "Kelompok Umur Pemula (TK/SD) s.d. Remaja",
    biayaDaftar: "Rp 75.000 / nomor lomba (termasuk sertifikat & medali finisher)",
    nomorLomba: ["25m Kickboard (Pemula)", "25m Gaya Bebas", "25m Gaya Dada", "50m Gaya Bebas", "50m Gaya Dada", "50m Gaya Punggung"]
  }
};

const $ = (id) => document.getElementById(id);
const waLink = (text) => `https://wa.me/${CONFIG.ADMIN_WA}?text=${encodeURIComponent(text)}`;

// =========================================================
// 2. INISIALISASI HALAMAN
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  if ($("floatingWaBtn")) $("floatingWaBtn").href = waLink("Halo Admin ArtSwimSchool, saya ingin bertanya tentang kelas renang.");

  if ($("btnMobileMenu") && $("mobileMenu")) {
    $("btnMobileMenu").onclick = () => $("mobileMenu").classList.toggle("hidden");
    $("mobileMenu").querySelectorAll("a, button").forEach(el => el.onclick = () => $("mobileMenu").classList.add("hidden"));
  }

  renderPoolTabs(CONFIG.DATA_KOLAM[0].id);
  renderCoaches();
  renderEvent();

  $("formPendaftaran")?.addEventListener("submit", (e) => kirimForm(e, "kelas"));
  $("formPendaftaranLomba")?.addEventListener("submit", (e) => kirimForm(e, "lomba"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") ["modalEventPromo", "modalDaftar", "modalLomba"].forEach(id => toggleModal(id, false));
  });

  if (CONFIG.EVENT_TERDEKAT.aktif && CONFIG.EVENT_TERDEKAT.autoPopupOnLoad) {
    setTimeout(bukaModalEventPromo, 350);
  }
});

// =========================================================
// 3. RENDER KOMPONEN (KOLAM, PELATIH, EVENT)
// =========================================================
function fallbackGambar(img, label = "ArtSwimSchool") {
  img.onerror = null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="100%" height="100%" fill="#e0f2fe"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0369a1">${label}</text></svg>`;
  img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderPoolTabs(selectedId) {
  const aktif = CONFIG.DATA_KOLAM.find(k => k.id === selectedId) || CONFIG.DATA_KOLAM[0];

  $("poolTabs").innerHTML = CONFIG.DATA_KOLAM.map(k => `
    <button onclick="renderPoolTabs('${k.id}')" class="px-4 py-2 rounded-full text-sm font-semibold border transition cursor-pointer ${k.id === aktif.id ? "bg-brand-600 text-white border-brand-600 shadow-sm" : "bg-white text-slate-700 border-slate-200 hover:border-brand-600 hover:text-brand-600"}">
      ${k.nama}
    </button>
  `).join("");

  $("poolDetailCard").innerHTML = `
    <div class="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      <div class="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-100 border border-slate-200/70">
        <img src="${aktif.gambar}" onerror="fallbackGambar(this, '${aktif.nama}')" alt="${aktif.nama}" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
        <span class="absolute bottom-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">${aktif.area}</span>
      </div>
      <div class="lg:col-span-7 space-y-4">
        <span class="text-xs font-semibold text-brand-600 uppercase tracking-wider">Lokasi Latihan Aktif</span>
        <h3 class="text-xl sm:text-2xl font-bold text-slate-900">${aktif.nama}</h3>
        <p class="text-sm text-slate-700"><strong>Jadwal Latihan:</strong> ${aktif.jadwal}</p>
        <p class="text-sm text-slate-500">${aktif.catatan}</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="${aktif.mapsUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition">Buka Google Maps</a>
          <button onclick="bukaModalDaftar(null, '${aktif.optionValue}')" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition cursor-pointer">Daftar di Kolam Ini</button>
        </div>
      </div>
    </div>
  `;
}

function renderCoaches() {
  $("coachGrid").innerHTML = CONFIG.DATA_PELATIH.map(c => {
    const inisial = c.nama.replace(/^Coach\s+/i, "").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const avatar = c.foto
      ? `<img src="${c.foto}" alt="${c.nama}" class="w-14 h-14 rounded-2xl object-cover border border-slate-200" />`
      : `<div class="w-14 h-14 rounded-2xl bg-brand-100 text-brand-700 font-bold text-lg flex items-center justify-center shrink-0">${inisial}</div>`;

    return `
      <div class="group bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-brand-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-3.5">${avatar}<div><h3 class="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">${c.nama}</h3><p class="text-xs font-medium text-slate-500">${c.peran}</p></div></div>
          <div class="mt-4 p-3 rounded-xl bg-brand-50/80 border border-brand-100 text-xs font-semibold text-brand-900">★ ${c.highlight}</div>
          <p class="text-xs text-slate-600 leading-relaxed mt-3.5">${c.deskripsi}</p>
        </div>
        <div class="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
          <div class="flex flex-wrap gap-1.5">${c.tags.map(t => `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">${t}</span>`).join("")}</div>
          <p class="text-[11px] text-slate-400">Homebase: <strong class="text-slate-600">${c.homebase}</strong></p>
        </div>
      </div>
    `;
  }).join("");
}

function renderEvent() {
  const ev = CONFIG.EVENT_TERDEKAT;
  if (!ev.aktif) return;

  // Isi Pop-up Promo Event
  $("promoEventBadge").innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span> ${ev.badge}`;
  $("promoEventTitle").textContent = ev.judul;
  $("promoEventDesc").textContent = ev.deskripsi;
  $("promoEventDate").textContent = `${ev.tanggal} (${ev.waktu})`;
  $("promoEventLoc").textContent = ev.lokasi;
  $("promoEventCat").textContent = ev.kategoriUmur;
  $("promoEventFee").textContent = ev.biayaDaftar;

  // Isi Banner Event di Halaman
  $("eventCardContainer").innerHTML = `
    <div class="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 lg:p-12 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-8 space-y-4">
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> ${ev.badge}
        </span>
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">${ev.judul}</h2>
        <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">${ev.deskripsi}</p>
        <div class="grid sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
          <div class="bg-white/5 border border-white/10 rounded-xl p-3.5"><span class="block text-slate-400 text-xs">Waktu</span><strong>${ev.tanggal} (${ev.waktu})</strong></div>
          <div class="bg-white/5 border border-white/10 rounded-xl p-3.5"><span class="block text-slate-400 text-xs">Lokasi</span><strong>${ev.lokasi}</strong></div>
        </div>
        <p class="text-xs text-slate-400">Kategori: ${ev.kategoriUmur} • Biaya: ${ev.biayaDaftar}</p>
      </div>
      <div class="lg:col-span-4 flex flex-col gap-3">
        <button onclick="bukaModalLomba()" class="w-full py-3.5 px-6 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-semibold transition shadow-lg cursor-pointer">Daftar Lomba Sekarang →</button>
        <a href="${waLink(`Halo Admin ArtSwimSchool, saya ingin bertanya detail / juknis untuk event ${ev.judul}.`)}" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-6 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-center font-medium text-sm transition">Tanya Juknis via WhatsApp</a>
      </div>
    </div>
  `;
}

// =========================================================
// 4. INTERAKSI UI (TAB PROGRAM & SMOOTH FAQ)
// =========================================================
function pilihTabProgram(kat) {
  document.querySelectorAll(".tab-program").forEach(b => {
    const aktif = b.id === `tab-${kat}`;
    b.classList.toggle("bg-white", aktif);
    b.classList.toggle("text-slate-900", aktif);
    b.classList.toggle("shadow-sm", aktif);
    b.classList.toggle("text-slate-600", !aktif);
  });
  document.querySelectorAll(".panel-program").forEach(p => p.classList.toggle("hidden", p.id !== `panel-${kat}`));
}

function toggleFaq(btn) {
  const target = btn.closest(".faq-item");
  const bukaTarget = btn.getAttribute("aria-expanded") !== "true";

  document.querySelectorAll("#faqContainer .faq-item").forEach(item => {
    const open = item === target && bukaTarget;
    item.querySelector("button").setAttribute("aria-expanded", String(open));
    item.querySelector(".faq-body").classList.toggle("grid-rows-[1fr]", open);
    item.querySelector(".faq-body").classList.toggle("grid-rows-[0fr]", !open);
    item.querySelector(".faq-body").classList.toggle("opacity-100", open);
    item.querySelector(".faq-body").classList.toggle("opacity-0", !open);
    item.classList.toggle("bg-white", open);
    item.classList.toggle("border-brand-200", open);
    item.classList.toggle("shadow-sm", open);
    item.querySelector(".faq-icon").classList.toggle("bg-brand-600", open);
    item.querySelector(".faq-icon").classList.toggle("text-white", open);
    item.querySelector("svg").classList.toggle("rotate-180", open);
  });
}

// =========================================================
// 5. KONTROL MODAL & PENGIRIMAN FORM
// =========================================================
function toggleModal(id, show) {
  const el = $(id);
  if (!el) return;
  if (id === "modalEventPromo") {
    const box = $("modalEventPromoBox");
    if (show) {
      el.classList.remove("hidden");
      el.classList.add("flex");
      requestAnimationFrame(() => { el.classList.remove("opacity-0"); box.classList.replace("scale-95", "scale-100"); });
    } else {
      el.classList.add("opacity-0");
      box.classList.replace("scale-100", "scale-95");
      setTimeout(() => { el.classList.add("hidden"); el.classList.remove("flex"); }, 250);
    }
    return;
  }
  el.classList.toggle("hidden", !show);
  el.classList.toggle("flex", show);
}

const bukaModalEventPromo = () => CONFIG.EVENT_TERDEKAT.aktif && toggleModal("modalEventPromo", true);
const tutupModalEventPromo = () => toggleModal("modalEventPromo", false);
const tutupModalDaftar = () => toggleModal("modalDaftar", false);
const tutupModalLomba = () => toggleModal("modalLomba", false);

function lanjutDaftarLombaDariPromo() {
  tutupModalEventPromo();
  setTimeout(bukaModalLomba, 260);
}

function bukaModalDaftar(paket = null, kolam = null) {
  $("formContainer").classList.remove("hidden");
  $("successContainer").classList.add("hidden");
  if (paket) $("selectPaket").value = paket;
  if (kolam) $("selectKolam").value = kolam;
  toggleModal("modalDaftar", true);
}

function bukaModalLomba() {
  $("formLombaContainer").classList.remove("hidden");
  $("successLombaContainer").classList.add("hidden");
  $("modalLombaTitle").textContent = `Daftar: ${CONFIG.EVENT_TERDEKAT.judul}`;
  $("checkboxNomorLomba").innerHTML = CONFIG.EVENT_TERDEKAT.nomorLomba.map(n => `
    <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-brand-600 cursor-pointer">
      <input type="checkbox" name="nomorLomba" value="${n}" class="rounded text-brand-600" />
      <span class="text-slate-700 font-medium">${n}</span>
    </label>
  `).join("");
  toggleModal("modalLomba", true);
}

async function kirimForm(e, tipe) {
  e.preventDefault();
  const isLomba = tipe === "lomba";
  const fd = new FormData(e.target);

  if (isLomba && fd.getAll("nomorLomba").length === 0) {
    alert("Silakan pilih minimal 1 nomor lomba yang akan diikuti.");
    return;
  }

  const btn = $(isLomba ? "btnSubmitLomba" : "btnSubmitDaftar");
  const labelAsli = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Mengirim...";

  const payload = isLomba
    ? { jenisForm: "Pendaftaran Lomba", namaEvent: CONFIG.EVENT_TERDEKAT.judul, ...Object.fromEntries(fd), nomorLomba: fd.getAll("nomorLomba").join(", ") }
    : { jenisForm: "Pendaftaran Kelas", ...Object.fromEntries(fd) };

  if (CONFIG.APPS_SCRIPT_POST_URL) {
    fetch(CONFIG.APPS_SCRIPT_POST_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).catch(() => {});
  }

  const pesanWa = isLomba
    ? `Halo Panitia/Admin ArtSwimSchool, saya mendaftarkan peserta lomba:\n• Event: ${payload.namaEvent}\n• Nama Atlet: ${payload.namaAtlet} (${payload.jenisKelamin} / ${payload.tahunLahir})\n• Asal Tim: ${payload.asalTim}\n• Nomor Lomba: ${payload.nomorLomba}`
    : `Halo Admin ArtSwimSchool, saya baru mendaftar melalui website:\n• Nama Siswa: ${payload.namaSiswa} (${payload.usia})\n• Wali Murid: ${payload.namaWali}\n• Lokasi Kolam: ${payload.kolam}\n• Program: ${payload.paket}`;

  $(isLomba ? "btnKonfirmasiLombaWa" : "btnKonfirmasiWa").href = waLink(pesanWa);
  $(isLomba ? "formLombaContainer" : "formContainer").classList.add("hidden");
  $(isLomba ? "successLombaContainer" : "successContainer").classList.remove("hidden");

  e.target.reset();
  btn.disabled = false;
  btn.textContent = labelAsli;
}