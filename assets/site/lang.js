/* 语言：第一次打开不带语言的地址（/、/ios/、/support/ 等，内容是英文）时，按系统或浏览器的语言换到对应的页面；在菜单里选过就记住，以后听你的。
   只在这台设备的浏览器里存一个语言代号，不发出去。带语言的地址（/zh-hans/ 等）不会自动跳，别人发来的链接打开就是那种语言。
   特意要看英文的链接加 ?lang=en，不跳。 */
(function () {
  "use strict";
  var KEY = "mw-lang", ALL = ["en", "zh-hans", "zh-hant", "ja", "ko", "es", "pt-br", "fr", "de", "it"];
  function saved() { try { var v = localStorage.getItem(KEY); return ALL.indexOf(v) >= 0 ? v : null; } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function system() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var t = String(list[i]).toLowerCase(), a = t.split("-")[0];
      if (a === "zh") return !/hans/.test(t) && /hant|-tw|-hk|-mo/.test(t) ? "zh-hant" : "zh-hans";
      if (a === "pt") return "pt-br";
      if (ALL.indexOf(a) >= 0) return a;
    }
    return "en";
  }
  if (document.documentElement.hasAttribute("data-auto") && !/[?&]lang=en\b/.test(location.search)) {
    var want = saved() || system();
    if (want !== "en") { location.replace("/" + want + location.pathname + location.search + location.hash); return; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".mw-langs a[data-l]"), d = document.querySelector("details.mw-langs");
    if (a) save(a.getAttribute("data-l"));
    else if (d && d.open && !d.contains(e.target)) d.open = false;
  });
  document.addEventListener("keydown", function (e) {
    var d = document.querySelector("details.mw-langs");
    if (e.key === "Escape" && d && d.open) { d.open = false; d.querySelector("summary").focus(); }
  });
})();
