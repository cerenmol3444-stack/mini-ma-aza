const temaBtn = document.getElementById("temaBtn");

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("koyu-tema");
    });
}
