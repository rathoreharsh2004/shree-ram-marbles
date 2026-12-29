(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* header solid on scroll + scroll progress bar */
  var header = document.querySelector(".site-header");
  var bar = document.getElementById("progress");
  function onScroll() {
    var sc = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("solid", sc > 60);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (sc / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* reveal on scroll */
  var targets = document.querySelectorAll(
    ".about h2,.about .sub,.stat,.section-head,.stone-card,.guide-item,.gallery a,.film,.why-item,.visit-grid > *"
  );
  if ("IntersectionObserver" in window && targets.length) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* pause hero video when it scrolls out of view (saves battery / data) */
  var heroVideo = document.getElementById("heroVideo");
  if (heroVideo && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var p = heroVideo.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          heroVideo.pause();
        }
      });
    }, { threshold: 0.15 });
    vio.observe(heroVideo);
  }

  /* only one video playing at a time */
  var videos = document.querySelectorAll(".film video");
  videos.forEach(function (v) {
    v.defaultMuted = false;
    v.muted = false;
    v.volume = 1;
    v.addEventListener("play", function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
    });
  });
})();
