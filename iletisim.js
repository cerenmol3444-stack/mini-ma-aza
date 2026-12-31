// 11.1 Fonksiyon ve submit olayı
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
const temaBtn = document.getElementById("temaBtn");

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("koyu-tema");
    });
}
