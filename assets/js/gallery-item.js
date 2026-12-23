// Clicking an extra thumbnail shows it in the main image slot.
document.addEventListener("DOMContentLoaded", function () {
  var main = document.getElementById("item-main-image");
  var thumbs = document.querySelectorAll(".extra-thumb");
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      main.src = btn.dataset.src;
      main.alt = btn.querySelector("img").alt;
      thumbs.forEach(function (t) { t.classList.remove("is-active"); });
      btn.classList.add("is-active");
      main.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
