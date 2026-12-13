/* 子页交互：导航状态、移动菜单、FAQ 折叠、滚动淡入、版权年份。
   不加载 site.js——它依赖首页的行程弹窗与表单节点。 */
(function () {
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById("burger");
  var menu = document.querySelector(".mobile-menu");
  burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
  });
  document.querySelectorAll(".mobile-menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      document.body.classList.remove("menu-open");
      menu.setAttribute("aria-hidden", "true");
    });
  });

  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-item__q");
    var a = item.querySelector(".faq-item__a");
    q.addEventListener("click", function () {
      var open = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (o) {
        o.classList.remove("open");
        o.querySelector(".faq-item__a").style.maxHeight = "0";
        o.querySelector(".faq-item__q").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  var ro = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      ro.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { ro.observe(el); });

  var y = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(y); });
})();
