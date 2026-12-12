/**
 * Home companies strip: static row when logos fit at min gap;
 * CSS marquee ticker when they overflow. Respects prefers-reduced-motion.
 */
(function () {
  var root = document.querySelector("[data-companies]");
  if (!root) return;

  var viewport = root.querySelector(".companies-viewport");
  var track = root.querySelector(".companies-track");
  var list = root.querySelector("[data-companies-list]");
  if (!viewport || !track || !list) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var clone = null;
  var raf = 0;

  function clearAlts(node) {
    node.querySelectorAll("img").forEach(function (img) {
      img.alt = "";
    });
  }

  function ensureClone() {
    if (clone) return;
    clone = list.cloneNode(true);
    clone.removeAttribute("data-companies-list");
    clone.classList.add("companies-list--clone");
    clone.setAttribute("aria-hidden", "true");
    clearAlts(clone);
    track.appendChild(clone);
  }

  function removeClone() {
    if (!clone) return;
    clone.remove();
    clone = null;
  }

  function logosFit() {
    // Measure in static (non-ticker) layout so scrollWidth reflects natural row width.
    var wasTicker = root.classList.contains("is-ticker");
    if (wasTicker) root.classList.remove("is-ticker");
    if (clone) clone.hidden = true;
    var fit = list.scrollWidth <= viewport.clientWidth + 1;
    if (clone) clone.hidden = false;
    if (wasTicker) root.classList.add("is-ticker");
    return fit;
  }

  function setEdgeFade(on) {
    root.classList.toggle("has-edge-fade", !!on);
  }

  function update() {
    if (reduceMotion.matches) {
      root.classList.add("is-reduced");
      root.classList.remove("is-ticker");
      removeClone();
      // Wrap is static; only fade if rows still clip horizontally.
      setEdgeFade(list.scrollWidth > viewport.clientWidth + 1);
      return;
    }

    root.classList.remove("is-reduced");

    if (logosFit()) {
      root.classList.remove("is-ticker");
      removeClone();
      setEdgeFade(false);
      return;
    }

    ensureClone();
    root.classList.add("is-ticker");
    setEdgeFade(true);
  }

  function scheduleUpdate() {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      raf = 0;
      update();
    });
  }

  if (typeof ResizeObserver !== "undefined") {
    var ro = new ResizeObserver(scheduleUpdate);
    ro.observe(viewport);
  } else {
    window.addEventListener("resize", scheduleUpdate);
  }

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", scheduleUpdate);
  } else if (reduceMotion.addListener) {
    reduceMotion.addListener(scheduleUpdate);
  }

  // Logos affect measured width once painted.
  var images = list.querySelectorAll("img");
  var pending = 0;
  images.forEach(function (img) {
    if (img.complete) return;
    pending += 1;
    img.addEventListener("load", scheduleUpdate, { once: true });
    img.addEventListener("error", scheduleUpdate, { once: true });
  });

  scheduleUpdate();
  if (pending) {
    window.addEventListener("load", scheduleUpdate, { once: true });
  }
})();
