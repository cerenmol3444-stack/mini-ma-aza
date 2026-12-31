// 11.2 jQuery
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
document.getElementById("temaBtn").addEventListener("click", function() {
    document.body.classList.toggle("koyu-tema");
});
// Detayı aç / kapat butonu
const detayBtn = document.getElementById("detayBtn");
const detay = document.getElementById("detay");

if (detayBtn && detay) {
  detayBtn.addEventListener("click", function () {
    const acikMi = detay.style.display !== "none";
    detay.style.display = acikMi ? "none" : "block";
    detayBtn.setAttribute("aria-expanded", !acikMi);
  });
}

// Bilgiyi vurgula butonu
const vurguBtn = document.getElementById("vurguBtn");

if (vurguBtn && detay) {
  vurguBtn.addEventListener("click", function () {
    detay.classList.toggle("vurgu");
    // Eğer style.css içinde .vurgulu sınıfı yoksa doğrudan arka plan rengi verir:
    if (!detay.style.backgroundColor) {
      detay.style.backgroundColor = "#fff3cd";
      detay.style.padding = "8px";
    } else {
      detay.style.backgroundColor = "";
      detay.style.padding = "";
    }
  });
}


