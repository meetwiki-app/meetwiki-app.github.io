/* 截图条的左右按钮。没有 JavaScript 时不显示按钮，手指或触控板照样能滑 */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  document.querySelectorAll(".strip").forEach(function (s) {
    var box = s.querySelector(".shots"), b = s.querySelectorAll(".turn button"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function step() { var f = box.querySelectorAll("figure"); return f[1].offsetLeft - f[0].offsetLeft; }
    function state() { b[0].disabled = box.scrollLeft < 8; b[1].disabled = box.scrollLeft > box.scrollWidth - box.clientWidth - 8; }
    [-1, 1].forEach(function (d, i) { b[i].addEventListener("click", function () { box.scrollBy({ left: d * step(), behavior: calm ? "auto" : "smooth" }); }); });
    box.addEventListener("scroll", state, { passive: true }); state();
    if (window.ResizeObserver) new ResizeObserver(state).observe(box); else addEventListener("resize", state);   // 样式表晚到、窗口变宽时重新算
  });
})();
