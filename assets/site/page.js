/* 介绍视频的播放按钮、截图条的左右按钮。没有 JavaScript 时视频用浏览器自带的控制条，截图条照样能滑 */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  document.querySelectorAll(".player").forEach(function (p) {   // 点了才下载、才出控制条；播完回到封面
    var v = p.querySelector("video"), b = p.querySelector("button");
    v.controls = false;
    b.addEventListener("click", function () { p.classList.add("on"); v.controls = true; v.focus({ preventScroll: true }); var r = v.play(); if (r) r.catch(function () {}); });
    v.addEventListener("ended", function () { p.classList.remove("on"); v.controls = false; v.load(); });
  });
  document.querySelectorAll(".strip").forEach(function (s) {
    var box = s.querySelector(".shots"), b = s.querySelectorAll(".turn button"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function step() { var f = box.querySelectorAll("figure"); return f[1].offsetLeft - f[0].offsetLeft; }
    function state() { b[0].disabled = box.scrollLeft < 8; b[1].disabled = box.scrollLeft > box.scrollWidth - box.clientWidth - 8; }
    [-1, 1].forEach(function (d, i) { b[i].addEventListener("click", function () { box.scrollBy({ left: d * step(), behavior: calm ? "auto" : "smooth" }); }); });
    box.addEventListener("scroll", state, { passive: true }); state();
    if (window.ResizeObserver) new ResizeObserver(state).observe(box); else addEventListener("resize", state);   // 样式表晚到、窗口变宽时重新算
  });
})();
