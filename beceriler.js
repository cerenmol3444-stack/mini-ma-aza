// 10.1 Diziler ve for döngüsü
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.

// 10.2 Diziye eleman ekleme
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
// Başlangıçtaki mevcut ürün kategorileri
const kategoriler = [
    "Kablosuz Kulaklık ve Ses Sistemleri",
    "Akıllı Saat ve Giyilebilir Teknoloji",
    "Masa Lambası ve Aydınlatma",
    "Powerbank ve Şarj Aksesuarları"
];

const listeleBtn = document.getElementById("beceriBtn");
const listeAlani = document.getElementById("beceriListesi");
const ekleBtn = document.getElementById("ekleBtn");
const yeniInput = document.getElementById("yeniBeceri");

// Listeyi ekrana yazdıran yardımcı fonksiyon
function kategorileriGoster() {
    listeAlani.innerHTML = ""; // Önceki listeyi temizle (tekrar tekrar eklememesi için)
    
    kategoriler.forEach(function (kategori) {
        const li = document.createElement("li");
        li.textContent = kategori;
        listeAlani.appendChild(li);
    });
}

// 1. "Kategorileri listele" Butonu
if (listeleBtn) {
    listeleBtn.addEventListener("click", function () {
        kategorileriGoster();
    });
}

// 2. "Ekle" Butonu (Yeni kategori önerisi ekleme)
if (ekleBtn) {
    ekleBtn.addEventListener("click", function () {
        const yeniKategori = yeniInput.value.trim();

        if (yeniKategori === "") {
            alert("Lütfen bir kategori adı yazın.");
            return;
        }

        kategoriler.push(yeniKategori);
        yeniInput.value = ""; // Kutuyu temizle
        kategorileriGoster(); // Güncel listeyi ekranda göster
    });
}

// 3. "Tema değiştir" Butonu
const temaBtn = document.getElementById("temaBtn");

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("koyu-tema");
    });
}