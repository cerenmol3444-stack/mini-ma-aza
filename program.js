// 10.3 Sayaç ve döngü
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
const temaBtn = document.getElementById("temaBtn");

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("koyu-tema");
    });
}
