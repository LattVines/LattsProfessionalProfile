// Clicking an extra thumbnail shows it in the main image slot.
document.addEventListener("DOMContentLoaded", function () {
  var frame = document.getElementById("item-frame");
  var main = document.getElementById("item-main-image");
  var thumbs = document.querySelectorAll(".extra-thumb");
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (main.getAttribute("src") !== btn.dataset.src) {
        // Resize the reserved frame to the new image's shape, show the skeleton until it loads
        frame.style.setProperty("--w", btn.dataset.w);
        frame.style.setProperty("--h", btn.dataset.h);
        main.classList.remove("is-loaded");
        main.src = btn.dataset.src;
        main.alt = btn.querySelector("img").alt;
      }
      thumbs.forEach(function (t) { t.classList.remove("is-active"); });
      btn.classList.add("is-active");
      main.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
