// =========================================================
// KONFIGURASI UTAMA (MUDAH DIUBAH KAPAN SAJA)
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
      // Ganti ke 'assets/img/kolam-anven.webp' jika foto asli kolam sudah siap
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
      // Ganti ke 'assets/img/kolam-awb.webp' jika foto asli kolam sudah siap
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
      // Ganti ke 'assets/img/kolam-greenvalley.webp' jika foto asli kolam sudah siap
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
      // Ganti ke 'assets/img/kolam-armed.webp' jika foto asli kolam sudah siap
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
      // Ganti ke 'assets/img/kolam-jta.webp' jika foto asli kolam sudah siap
      gambar: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
      mapsUrl: "https://maps.google.com/?q=Jaya+Tirta+Abadi+Bojong+Purwakarta",
      optionValue: "Jaya Tirta Abadi / JTA (Bojong)"
    }
  ]
};

// =========================================================
// FALLBACK OTOMATIS JIKA GAMBAR GAGAL DIMUAT / OFFLINE
// =========================================================
function fallbackGambar(imgEl, label = "ArtSwimSchool") {
  imgEl.onerror = null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <path d="M0 360 Q 200 320 400 360 T 800 360 L 800 500 L 0 500 Z" fill="#0ea5e9" opacity="0.25"/>
    <path d="M0 400 Q 200 360 400 400 T 800 400 L 800 500 L 0 500 Z" fill="#0284c7" opacity="0.35"/>
    <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="bold" fill="#0369a1">${label}</text>
    <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#0284c7">Foto Kolam Latihan • ArtSwimSchool</text>
  </svg>`;
  imgEl.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// =========================================================
// INISIALISASI HALAMAN
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const waBtn = document.getElementById("floatingWaBtn");
  if (waBtn) {
    waBtn.href = `https://wa.me/${CONFIG.ADMIN_WA}?text=${encodeURIComponent("Halo Admin ArtSwimSchool, saya ingin bertanya tentang kelas renang.")}`;
  }

  const btnMobile = document.getElementById("btnMobileMenu");
  const mobileMenu = document.getElementById("mobileMenu");
  if (btnMobile && mobileMenu) {
    btnMobile.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  renderPoolTabs(CONFIG.DATA_KOLAM[0].id);

  const form = document.getElementById("formPendaftaran");
  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }
});

// =========================================================
// TAB PROGRAM & BIAYA (HOVER & KLIK)
// =========================================================
function pilihTabProgram(kategori) {
  document.querySelectorAll(".tab-program").forEach(btn => {
    btn.classList.remove("bg-white", "text-slate-900", "shadow-sm");
    btn.classList.add("text-slate-600");
  });

  const activeBtn = document.getElementById(`tab-${kategori}`);
  if (activeBtn) {
    activeBtn.classList.add("bg-white", "text-slate-900", "shadow-sm");
    activeBtn.classList.remove("text-slate-600");
  }

  document.querySelectorAll(".panel-program").forEach(panel => panel.classList.add("hidden"));
  const activePanel = document.getElementById(`panel-${kategori}`);
  if (activePanel) activePanel.classList.remove("hidden");
}

// =========================================================
// PILL TABS LOKASI KOLAM, FOTO & JADWAL
// =========================================================
function renderPoolTabs(selectedId) {
  const tabsContainer = document.getElementById("poolTabs");
  const detailCard = document.getElementById("poolDetailCard");
  if (!tabsContainer || !detailCard) return;

  tabsContainer.innerHTML = CONFIG.DATA_KOLAM.map(kolam => {
    const isActive = kolam.id === selectedId;
    const cls = isActive
      ? "bg-brand-600 text-white border-brand-600 shadow-xs"
      : "bg-white text-slate-700 border-slate-200 hover:border-brand-600 hover:text-brand-600";
    return `<button onclick="renderPoolTabs('${kolam.id}')" class="px-4 py-2 rounded-full text-sm font-semibold border transition cursor-pointer ${cls}">${kolam.nama}</button>`;
  }).join("");

  const aktif = CONFIG.DATA_KOLAM.find(k => k.id === selectedId) || CONFIG.DATA_KOLAM[0];
  detailCard.innerHTML = `
    <div class="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      <!-- Foto Kolam -->
      <div class="lg:col-span-5">
        <div class="relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-100 border border-slate-200/70">
          <img
            src="${aktif.gambar}"
            onerror="fallbackGambar(this, '${aktif.nama}')"
            alt="Kolam Renang ${aktif.nama} Purwakarta"
            class="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
          <span class="absolute bottom-3 left-3 bg-slate-900/75 backdrop-blur-xs text-white text-xs font-medium px-3 py-1 rounded-full">
            ${aktif.area}
          </span>
        </div>
      </div>

      <!-- Detail Jadwal & Aksi -->
      <div class="lg:col-span-7 flex flex-col justify-between space-y-5">
        <div class="space-y-2.5">
          <span class="text-xs font-semibold text-brand-600 uppercase tracking-wider">Lokasi Latihan Aktif</span>
          <h3 class="text-xl sm:text-2xl font-bold text-slate-900">${aktif.nama}</h3>
          <p class="text-sm text-slate-700 leading-relaxed">
            <strong>Jadwal Latihan:</strong> ${aktif.jadwal}
          </p>
          <p class="text-sm text-slate-500 leading-relaxed">${aktif.catatan}</p>
        </div>

        <div class="flex flex-wrap gap-3 pt-1">
          <a href="${aktif.mapsUrl}" target="_blank" rel="noopener noreferrer"
             class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition">
            Buka Google Maps
          </a>
          <button onclick="bukaModalDaftar(null, '${aktif.optionValue}')"
                  class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition">
            Daftar di Kolam Ini
          </button>
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// ACCORDION FAQ
// =========================================================
function toggleFaq(btn) {
  const body = btn.nextElementSibling;
  const icon = btn.querySelector(".faq-icon");
  const isOpen = !body.classList.contains("hidden");

  body.classList.toggle("hidden");
  if (icon) icon.textContent = isOpen ? "+" : "−";
}

// =========================================================
// MODAL PENDAFTARAN & PENGIRIMAN DATA
// =========================================================
function bukaModalDaftar(paketPilihan = null, kolamPilihan = null) {
  const modal = document.getElementById("modalDaftar");
  document.getElementById("formContainer").classList.remove("hidden");
  document.getElementById("successContainer").classList.add("hidden");

  if (paketPilihan) {
    document.getElementById("selectPaket").value = paketPilihan;
  }
  if (kolamPilihan) {
    document.getElementById("selectKolam").value = kolamPilihan;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function tutupModalDaftar() {
  const modal = document.getElementById("modalDaftar");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("btnSubmitDaftar");
  btn.disabled = true;
  btn.textContent = "Mengirim data...";

  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    if (CONFIG.APPS_SCRIPT_POST_URL) {
      await fetch(CONFIG.APPS_SCRIPT_POST_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
    }
  } catch (err) {
    console.warn("Mode prototype offline / API belum terhubung:", err);
  }

  const pesanWa = `Halo Admin ArtSwimSchool, saya baru mendaftar melalui website:\n• Nama Siswa: ${payload.namaSiswa} (${payload.usia})\n• Wali Murid: ${payload.namaWali}\n• Lokasi Kolam: ${payload.kolam}\n• Program: ${payload.paket}`;
  document.getElementById("btnKonfirmasiWa").href = `https://wa.me/${CONFIG.ADMIN_WA}?text=${encodeURIComponent(pesanWa)}`;

  document.getElementById("formContainer").classList.add("hidden");
  document.getElementById("successContainer").classList.remove("hidden");
  e.target.reset();
  btn.disabled = false;
  btn.textContent = "Kirim Pendaftaran";
}