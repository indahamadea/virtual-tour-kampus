
// ==========================================
// 1. NAVIGASI AKTIF
// ==========================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-menu a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});


// ==========================================
// 2. DATA LOKASI DAN GALERI FOTO KAMPUS
// ==========================================

const campusLocations = {

    // GERBANG KAMPUS
    "gerbang-kampus": {
        title: "Gerbang Kampus",
        description: "Area pintu masuk kampus Fakultas Teknik Informatika.",
        detail: "Gerbang Kampus merupakan area utama yang menjadi akses masuk menuju lingkungan kampus.",

        images: [
            {
                src: "images/gerbang-kampus.jpg",
                caption: "Tampilan utama Gerbang Kampus"
            },
            {
                src: "images/gerbang-kampus/gerbang-kampus-1.jpg",
                caption: "Sudut lain Gerbang Kampus"
            },
            {
                src: "images/gerbang-kampus/gerbang-kampus-2.jpg",
                caption: "Area lain Gerbang Kampus"
            }
        ]
    },


    // LOBBY UTAMA
    "lobby-utama": {
        title: "Lobby Utama",
        description: "Area lobby utama kampus.",
        detail: "Lobby Utama merupakan area yang digunakan sebagai tempat penerimaan dan akses menuju fasilitas kampus.",

        images: [
            {
                src: "images/lobby-utama.jpg",
                caption: "Tampilan utama Lobby Utama"
            },
            {
                src: "images/lobby-utama/lobby-utama-1.jpg",
                caption: "Sudut lain Lobby Utama"
            },
            {
                src: "images/lobby-utama/lobby-utama-2.jpg",
                caption: "Area lain Lobby Utama"
            }
        ]
    },


    // LABORATORIUM KOMPUTER
    "laboratorium-komputer": {
        title: "Laboratorium Komputer",
        description: "Fasilitas laboratorium komputer kampus.",
        detail: "Laboratorium Komputer merupakan fasilitas yang digunakan mahasiswa untuk kegiatan praktikum dan pembelajaran.",

        images: [
            {
                src: "images/laboratorium-komputer.jpg",
                caption: "Tampilan utama Laboratorium Komputer"
            },
            {
                src: "images/laboratorium-komputer/laboratorium-komputer-1.jpg",
                caption: "Sudut lain Laboratorium Komputer"
            },
            {
                src: "images/laboratorium-komputer/laboratorium-komputer-2.jpg",
                caption: "Area lain Laboratorium Komputer"
            }
        ]
    },


    // GEDUNG AGUSTINUS
    "gedung-agustinus": {
        title: "Gedung Agustinus",
        description: "Area Gedung Agustinus di lingkungan kampus.",
        detail: "Gedung Agustinus merupakan salah satu gedung yang berada di lingkungan kampus.",

        images: [
            {
                src: "images/gedung-agustinus.jpg",
                caption: "Tampilan utama Gedung Agustinus"
            },
            {
                src: "images/gedung-agustinus/gedung-agustinus-1.jpg",
                caption: "Sudut lain Gedung Agustinus"
            },
            {
                src: "images/gedung-agustinus/gedung-agustinus-2.jpg",
                caption: "Area lain Gedung Agustinus"
            }
        ]
    },


    // RUANG KELAS
    "ruang-kelas": {
        title: "Ruang Kelas",
        description: "Ruang pembelajaran mahasiswa Fakultas Teknik Informatika.",
        detail: "Ruang Kelas merupakan fasilitas yang digunakan untuk kegiatan perkuliahan dan pembelajaran mahasiswa.",

        images: [
            {
                src: "images/ruang-kelas.jpg",
                caption: "Tampilan utama Ruang Kelas"
            },
            {
                src: "images/ruang-kelas/ruang-kelas-1.jpg",
                caption: "Sudut lain Ruang Kelas"
            },
            {
                src: "images/ruang-kelas/ruang-kelas-2.jpg",
                caption: "Area lain Ruang Kelas"
            }
        ]
    }

};


// ==========================================
// 3. MEMBUAT CAROUSEL FOTO
// ==========================================

function buatCarousel(daftarFoto, onKlikFoto) {

    const KECEPATAN = 6000;

    const wrapper = document.createElement("div");
    wrapper.className = "carousel";

    const track = document.createElement("div");
    track.className = "carousel-track";

    let indeks = 0;
    let timer = null;

    const jumlahFoto = daftarFoto.length;


    // Membuat slide foto
    daftarFoto.forEach(foto => {

        const slide = document.createElement("div");
        slide.className = "carousel-slide";

        const img = document.createElement("img");

        img.src = foto.src;
        img.alt = foto.caption;

        // Klik foto untuk memperbesar
        img.addEventListener("click", function() {

            if (img.complete && img.naturalWidth > 0) {
                onKlikFoto(foto.src, foto.caption);
            }

        });

        // Menangani foto yang tidak ditemukan
        img.onerror = function() {

            console.error("Foto tidak ditemukan:", foto.src);

            slide.innerHTML =
                "<p>Foto tidak dapat dimuat. Periksa nama dan lokasi file.</p>";

        };

        slide.appendChild(img);
        track.appendChild(slide);

    });


    // Tombol sebelumnya
    const tombolKiri = document.createElement("button");

    tombolKiri.className = "carousel-btn carousel-prev";
    tombolKiri.innerHTML = "&#10094;";
    tombolKiri.setAttribute("aria-label", "Foto sebelumnya");


    // Tombol berikutnya
    const tombolKanan = document.createElement("button");

    tombolKanan.className = "carousel-btn carousel-next";
    tombolKanan.innerHTML = "&#10095;";
    tombolKanan.setAttribute("aria-label", "Foto berikutnya");


    // Indikator titik
    const wadahDots = document.createElement("div");
    wadahDots.className = "carousel-dots";

    const dots = [];

    daftarFoto.forEach((foto, i) => {

        const dot = document.createElement("button");

        dot.className = "carousel-dot";

        dot.setAttribute(
            "aria-label",
            `Pindah ke foto ${i + 1}`
        );

        dot.addEventListener("click", function() {

            tampilkan(i);
            resetTimer();

        });

        wadahDots.appendChild(dot);
        dots.push(dot);

    });


    // Menampilkan foto berdasarkan indeks
    function tampilkan(i) {

        indeks = (i + jumlahFoto) % jumlahFoto;

        track.style.transform =
            `translateX(-${indeks * 100}%)`;

        dots.forEach((dot, j) => {

            dot.classList.toggle(
                "active",
                j === indeks
            );

        });

    }


    // Pergantian foto otomatis
    function mulaiTimer() {

        clearInterval(timer);

        timer = setInterval(() => {

            tampilkan(indeks + 1);

        }, KECEPATAN);

    }


    function resetTimer() {

        mulaiTimer();

    }


    // Tombol kiri
    tombolKiri.addEventListener("click", function() {

        tampilkan(indeks - 1);
        resetTimer();

    });


    // Tombol kanan
    tombolKanan.addEventListener("click", function() {

        tampilkan(indeks + 1);
        resetTimer();

    });


    // Navigasi geser pada HP
    let posisiAwal = 0;

    wrapper.addEventListener("touchstart", function(event) {

        posisiAwal = event.touches[0].clientX;

    }, { passive: true });


    wrapper.addEventListener("touchend", function(event) {

        const posisiAkhir = event.changedTouches[0].clientX;

        const selisih = posisiAkhir - posisiAwal;

        if (Math.abs(selisih) < 50) return;

        tampilkan(
            selisih < 0 ? indeks + 1 : indeks - 1
        );

        resetTimer();

    }, { passive: true });


    // Memasukkan elemen ke carousel
    wrapper.append(
        track,
        tombolKiri,
        tombolKanan,
        wadahDots
    );

    tampilkan(0);

    // Menjalankan pergantian otomatis
    if (jumlahFoto > 1) {
        mulaiTimer();
    }

    return wrapper;

}


// ==========================================
// 4. MENAMPILKAN GALERI FOTO LOKASI
// ==========================================

function displayLocation() {

    const params = new URLSearchParams(
        window.location.search
    );

    const locationKey =
        params.get("lokasi") || "gerbang-kampus";

    const lokasi = campusLocations[locationKey];

    const titleElement =
        document.getElementById("location-title");

    const descriptionElement =
        document.getElementById("location-description");

    const detailElement =
        document.getElementById("location-detail");

    const galleryElement =
        document.getElementById("location-gallery");


    // Memastikan halaman tour tersedia
    if (!galleryElement) return;


    // Jika lokasi tidak ditemukan
    if (!lokasi) {

        titleElement.textContent = "Lokasi Tidak Ditemukan";

        descriptionElement.textContent =
            "Lokasi yang kamu pilih tidak tersedia.";

        detailElement.textContent = "";

        galleryElement.innerHTML =
            "<p>Maaf, lokasi yang dipilih tidak ditemukan.</p>";

        return;

    }


    // Menampilkan informasi lokasi
    titleElement.textContent = lokasi.title;

    descriptionElement.textContent = lokasi.description;

    detailElement.textContent = lokasi.detail;


    // Menghapus galeri sebelumnya
    galleryElement.innerHTML = "";


    // Menampilkan carousel
    if (lokasi.images && lokasi.images.length > 0) {

        const carousel = buatCarousel(
            lokasi.images,
            openPhoto
        );

        galleryElement.appendChild(carousel);

    } else {

        galleryElement.innerHTML =
            "<p>Belum ada foto untuk lokasi ini.</p>";

    }

}


// ==========================================
// 5. MEMBUKA FOTO UKURAN BESAR
// ==========================================

function openPhoto(src, caption) {

    const modal =
        document.getElementById("photo-modal");

    const modalImage =
        document.getElementById("modal-image");

    const modalCaption =
        document.getElementById("modal-caption");


    if (!modal || !modalImage || !modalCaption) return;

    modalImage.src = src;

    modalCaption.textContent = caption;

    modal.classList.add("active");

}


// ==========================================
// 6. MENUTUP FOTO UKURAN BESAR
// ==========================================

const modal = document.getElementById("photo-modal");

const closeModal =
    document.getElementById("close-modal");


// Tombol tutup
if (closeModal && modal) {

    closeModal.addEventListener("click", function() {

        modal.classList.remove("active");

    });

}


// Klik area luar foto
if (modal) {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {

            modal.classList.remove("active");

        }

    });

}


// Tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && modal) {

        modal.classList.remove("active");

    }

});


// ==========================================
// 7. MENJALANKAN PROGRAM
// ==========================================

displayLocation();
