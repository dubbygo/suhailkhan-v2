/* Suhail Khan v2 — shared site behaviour: mobile nav, cookie banner, reveal on scroll, footer year. */
(function () {
  // Mobile nav
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", function () { navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { navLinks.classList.remove("open"); });
    });
  }

  // Cookie consent banner (remembered in localStorage)
  var banner = document.getElementById("cookie-banner");
  try {
    var choice = localStorage.getItem("sk_cookie_choice");
    if (!choice && banner) banner.classList.add("show");
  } catch (e) { if (banner) banner.classList.add("show"); }
  function setChoice(v) {
    try { localStorage.setItem("sk_cookie_choice", v); } catch (e) {}
    if (banner) banner.classList.remove("show");
  }
  var acc = document.getElementById("cookie-accept");
  var dec = document.getElementById("cookie-decline");
  if (acc) acc.addEventListener("click", function () { setChoice("accepted"); });
  if (dec) dec.addEventListener("click", function () { setChoice("declined"); });

  // Reveal on scroll
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.08 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Active nav link
  var path = (location.pathname.split("/").pop() || "index.html").split("?")[0];
  document.querySelectorAll(".nav-links a.nl").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) a.classList.add("active");
  });
})();
