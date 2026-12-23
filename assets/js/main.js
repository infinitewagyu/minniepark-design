/* Minnie Park — portfolio interactions (rotating hero line, lightbox, nav) */
(function () {
  "use strict";

  /* ---- Hero rotating phrase ------------------------------------------- */
  var rotator = document.querySelector("[data-rotator]");
  if (rotator) {
    var phrases = [
      "User Experience & Interaction",
      "Inter-personal Relationship",
      "Learning Something New"
    ];
    var idx = 0;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      setInterval(function () {
        rotator.classList.add("is-hidden");
        setTimeout(function () {
          idx = (idx + 1) % phrases.length;
          rotator.textContent = phrases[idx];
          rotator.classList.remove("is-hidden");
        }, 320);
      }, 3200);
    }
  }

  /* ---- Lightbox for content images ------------------------------------ */
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var closeBtn = lightbox.querySelector(".lightbox__close");

    function openLightbox(img) {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      lightbox.classList.add("is-open");
      document.body.classList.add("no-scroll");
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      lbImg.removeAttribute("src");
    }

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.tagName === "IMG" && t.classList.contains("zoomable")) {
        openLightbox(t);
      }
    });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target === closeBtn || e.target === lbImg) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  /* ---- Nav dropdown: close on outside click / Escape ------------------- */
  var dropdowns = document.querySelectorAll(".nav-dd");
  if (dropdowns.length) {
    document.addEventListener("click", function (e) {
      dropdowns.forEach(function (dd) {
        if (dd.open && !dd.contains(e.target)) {
          dd.open = false;
        }
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        dropdowns.forEach(function (dd) { dd.open = false; });
      }
    });
  }
})();
