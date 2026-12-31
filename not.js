let genelToplam = 0;

const ekleBtn = document.getElementById("ekleBtn");
const temizleBtn = document.getElementById("temizleBtn");
const sepetListesi = document.getElementById("sepetListesi");
const sonucAlani = document.getElementById("sepetSonuc");

function toplamiGuncelle() {
    if (genelToplam === 0) {
        sonucAlani.innerHTML = "<strong>Genel Toplam: 0.00 TL</strong>";
        return;
    }

    if (genelToplam >= 500) {
        sonucAlani.innerHTML = "<strong>Genel Toplam: " + genelToplam.toFixed(2) + " TL (Kargo Ücretsiz!)</strong>";
    } else {
        const kargoDahil = genelToplam + 50;
        sonucAlani.innerHTML = "<strong>Ara Toplam: " + genelToplam.toFixed(2) + " TL + 50 TL Kargo = " + kargoDahil.toFixed(2) + " TL</strong>";
    }
}

if (ekleBtn) {
    ekleBtn.addEventListener("click", function () {
        const urunSelect = document.getElementById("urunSec");
        const birimFiyat = Number(urunSelect.value);
        const urunAdi = urunSelect.options[urunSelect.selectedIndex].text.split(" - ")[0];
        const adet = Number(document.getElementById("adet").value);

        if (adet <= 0) {
            alert("Lütfen en az 1 adet girin.");
            return;
        }

        const araTutar = birimFiyat * adet;
        genelToplam += araTutar;

        const li = document.createElement("li");
        li.textContent = urunAdi + " (" + adet + " adet) = " + araTutar.toFixed(2) + " TL";
        sepetListesi.appendChild(li);

        toplamiGuncelle();
    });
}

if (temizleBtn) {
    temizleBtn.addEventListener("click", function () {
        genelToplam = 0;
        sepetListesi.innerHTML = "";
        toplamiGuncelle();
    });
}

const temaBtn = document.getElementById("temaBtn");

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("koyu-tema");
    });
}