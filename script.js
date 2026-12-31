// 11.1 Ortak tema fonksiyonu ve click olayı
// TODO: Tema kodunu buraya ekleyin.
$(document).ready(function() {
    $("#temaBtn").click(function() {
        $("body").toggleClass("koyu-tema");
    });
});