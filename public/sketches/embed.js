// Se carga dentro de cada sketch cuando se muestra en la galería.
// Ajusta el layout para que el sketch quede compacto y le avisa a la página
// contenedora cuánto mide (canvas + sliders), así puede escalarlo.
(function () {
  var style = document.createElement("style");
  style.textContent =
    "html,body{margin:0;padding:0;overflow:hidden;background:transparent}" +
    "body{display:inline-block;vertical-align:top}" +
    "#container{position:static!important;transform:none!important}";
  document.head.appendChild(style);

  // ?seed=N fija random() y noise() para que el resultado se pueda repetir.
  var seed = new URLSearchParams(location.search).get("seed");
  if (seed !== null) {
    document.addEventListener("DOMContentLoaded", function () {
      var original = window.setup;
      if (typeof original !== "function") return;
      window.setup = function () {
        randomSeed(+seed);
        noiseSeed(+seed);
        original();
      };
    });
  }

  var last = "";
  function report() {
    var w = Math.ceil(document.body.scrollWidth);
    var h = Math.ceil(document.body.scrollHeight);
    var key = w + "x" + h;
    if (!w || !h || key === last) return;
    last = key;
    parent.postMessage({ type: "p5-size", w: w, h: h }, "*");
  }

  window.addEventListener("load", function () {
    report();
    new ResizeObserver(report).observe(document.body);
  });
})();
