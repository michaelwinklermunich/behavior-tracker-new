// Shows the page in the visitor's language (English, German or French); the buttons switch manually.
(function () {
  var supported = ["en", "de", "fr"];
  function set(lang) {
    document.body.className = document.body.className.replace(/show-\w+/, "") + " show-" + lang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".langs button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  set(supported.indexOf(saved) >= 0 ? saved : (supported.indexOf(browser) >= 0 ? browser : "en"));
  document.querySelectorAll(".langs button").forEach(function (b) { b.onclick = function () { set(b.dataset.lang); }; });
})();
