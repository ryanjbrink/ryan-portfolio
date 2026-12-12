/**
 * Case study article: reads the in-document source and renders the showcase.
 * Studies with data-protected stay hidden until the admin password checks out.
 */
(function () {
  const PASS_KEY = "rb_stats_pass_v1";
  const LEGACY_VIEW_KEY = "rb_case_view";

  const source = document.querySelector("article.case-study");
  if (!source) return;

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isProtected = source.hasAttribute("data-protected");
  const study = read(source);
  if (study.shots) root.dataset.shots = study.shots;

  let article = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function chevron(path) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    svg.setAttribute("aria-hidden", "true");
    const line = document.createElementNS(ns, "path");
    line.setAttribute("d", path);
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-linejoin", "round");
    svg.append(line);
    return svg;
  }

  function read(node) {
    const hero = node.querySelector(".case-hero");
    const heroImg = hero && hero.querySelector("img.case-hero-media");
    const heroVideo = hero && hero.querySelector("video.case-hero-media");
    let heroMedia = null;
    if (heroImg) {
      heroMedia = {
        kind: "image",
        src: heroImg.getAttribute("src"),
        alt: heroImg.getAttribute("alt") || "",
        fit: heroImg.classList.contains("case-hero-media--fit"),
      };
    } else if (heroVideo) {
      const s = heroVideo.querySelector("source");
      heroMedia = {
        kind: "video",
        src: heroVideo.getAttribute("src") || (s && s.getAttribute("src")),
        poster: heroVideo.getAttribute("poster"),
      };
    }
    const tagline = node.querySelector(".case-hero-tagline");
    return {
      name: node.dataset.cardName || "",
      tag: node.dataset.cardTag || "",
      strike: node.hasAttribute("data-card-tag-strike"),
      tagline: tagline ? tagline.textContent.trim() : "",
      hero: heroMedia,
      shots: node.dataset.shots || "",
      sections: [...node.querySelectorAll(".case-section")].map((section) => {
        const heading = section.querySelector("h2, h3");
        const media = (() => {
          const raw = section.dataset.media;
          if (!raw) return null;
          const sources = raw.split(",").map((s) => s.trim()).filter(Boolean);
          const fit = section.hasAttribute("data-media-fit");
          if (sources.length > 1) {
            return {
              kind: "gallery",
              items: sources.map((src) => ({ kind: "image", src })),
              fit,
            };
          }
          return {
            kind: section.dataset.mediaKind === "video" ? "video" : "image",
            src: sources[0],
            poster: section.dataset.mediaPoster,
            fit,
          };
        })();
        return {
          heading: heading ? heading.textContent.trim() : "",
          summary: section.dataset.mobileSummary || "",
          live: section.dataset.live || "",
          liveLabel: section.dataset.liveLabel || "",
          shot: section.dataset.shot || "",
          shotRatio: section.dataset.shotRatio || "",
          shotFade: section.dataset.shotFade || "",
          shotCrop: section.dataset.shotCrop || "",
          shotFrame: section.dataset.shotFrame || "",
          caption: section.dataset.caption || "",
          side: section.dataset.side === "right" ? "right" : "left",
          layout: section.dataset.layout || "",
          tone: section.dataset.tone || "",
          insert: section.hasAttribute("data-insert"),
          media,
          nodes: [...section.children].filter((child) => child !== heading).map((child) => child.cloneNode(true)),
        };
      }),
    };
  }

  /* ---------- Nav: back ---------- */

  const nav = el("nav", "cs-nav");
  nav.setAttribute("aria-label", "Case study");
  const back = el("a", "cs-back");
  back.href = "index.html";
  back.setAttribute("aria-label", "Back to Home");
  back.append(chevron("M15 6l-6 6 6 6"));
  nav.append(back);
  body.append(nav);
  if (window.SiteTheme) window.SiteTheme.mountPicker();

  /* Old ?view= / ?slide= links and saved Snack/Pitch preferences land on the article */
  function clearLegacyView() {
    try {
      localStorage.removeItem(LEGACY_VIEW_KEY);
    } catch (_) {}
    const url = new URL(location.href);
    if (!url.searchParams.has("view") && !url.searchParams.has("slide")) return;
    url.searchParams.delete("view");
    url.searchParams.delete("slide");
    history.replaceState(history.state, "", url);
  }

  function playVideos(scope, on) {
    if (!scope) return;
    scope.querySelectorAll("video").forEach((video) => {
      if (on && !reduceMotion) video.play().catch(() => {});
      else video.pause();
    });
  }

  /* ---------- Article ---------- */

  function theme() {
    return root.classList.contains("dark") || body.classList.contains("dark-mode") ? "dark" : "light";
  }

  function plain(src) {
    return (src || "").split("?")[0];
  }

  function figure(media, alt) {
    const fig = el("figure", "cs-read-figure");
    if (media.kind === "video") {
      const video = el("video", "cs-read-media");
      video.src = media.src;
      if (media.poster) video.poster = media.poster;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-label", alt);
      fig.append(video);
    } else {
      const img = el("img", "cs-read-media");
      img.src = media.src;
      img.alt = media.alt != null ? media.alt : alt;
      img.loading = "lazy";
      img.decoding = "async";
      if (media.fit) fig.classList.add("cs-read-figure--fit");
      fig.append(img);
    }
    return fig;
  }

  function liveFrame(section) {
    const fig = el("figure", "cs-read-figure cs-read-figure--live");
    const frame = el("iframe", "cs-read-live");
    frame.title = section.liveLabel || section.heading;
    frame.loading = "lazy";
    frame.setAttribute("scrolling", "no");
    frame.dataset.base = section.live;
    frame.src = section.live + "&theme=" + theme();
    fig.append(frame);
    return fig;
  }

  function shotFrame(shot, label, extra, align, fade, crop, caption, interactive, fill) {
    const fig = el("figure", "cs-show-shot" + (extra ? " " + extra : ""));
    if (shot) fig.dataset.shot = shot;
    const frame = el("iframe", "cs-read-live");
    frame.title = label;
    frame.loading = "lazy";
    if (!interactive) frame.tabIndex = -1;
    frame.setAttribute("scrolling", "no");
    let base = study.shots + "&shot=" + shot;
    if (align) base += "&align=" + align;
    if (fade) {
      base += "&fade=" + fade;
      fig.dataset.fade = fade;
    }
    if (crop) base += "&crop=" + crop;
    if (fill) base += "&fill=1";
    frame.dataset.base = base;
    frame.src = frame.dataset.base + "&theme=" + theme();
    /* Detail/quiet/soft-phone: wrap iframe so alpha mask and drop-shadow live on different layers */
    if (extra && /\bcs-show-shot--(?:detail|quiet|soft-phone)\b/.test(extra)) {
      const fadeWrap = el("div", "cs-detail-fade");
      fadeWrap.append(frame);
      fig.append(fadeWrap);
    } else {
      fig.append(frame);
    }
    if (caption) fig.append(el("figcaption", "cs-show-caption", caption));
    return fig;
  }

  /** Final-design Manual Hook simulator: steps + cues flanking a live phone. */
  function mountSimulate(block, section) {
    const stepsNode = section.nodes.find((node) => node.classList.contains("case-sim-steps"));
    const steps = (stepsNode ? [...stepsNode.querySelectorAll(":scope > li")] : [])
      .map((li, i) => ({
        shot: li.dataset.shot || section.shot || "list",
        label: (li.textContent || "").trim() || "Step " + (i + 1),
        cue: li.dataset.cue || "",
      }))
      .filter((step) => step.shot);
    if (!steps.length && section.shot) {
      steps.push({
        shot: section.shot,
        label: section.liveLabel || section.heading,
        cue: section.summary || "",
      });
    }
    if (!steps.length || !study.shots) return;

    const stage = el("div", "cs-sim-stage");
    const nav = el("nav", "cs-sim-steps");
    nav.setAttribute("aria-label", "Manual Hook steps");
    const buttons = steps.map((step, i) => {
      const button = el("button", "cs-sim-step");
      button.type = "button";
      button.append(el("span", "cs-sim-step-num", String(i + 1).padStart(2, "0")));
      button.append(el("span", "cs-sim-step-label", step.label));
      button.addEventListener("click", () => go(i));
      nav.append(button);
      return button;
    });

    const fig = shotFrame(
      steps[0].shot,
      section.liveLabel || steps[0].label,
      "cs-show-shot--sim",
      "",
      "",
      "",
      "",
      true,
    );
    if (section.shotRatio) fig.style.setProperty("--shot-ratio", section.shotRatio);
    const frame = fig.querySelector("iframe.cs-read-live");

    const cue = el("aside", "cs-sim-cue");
    cue.append(el("p", "cs-sim-cue-kicker", "In this step"));
    const cueBody = el("p", "cs-sim-cue-body");
    cue.append(cueBody);
    const controls = el("div", "cs-sim-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Step navigation");
    const prev = el("button", "cs-sim-control");
    prev.type = "button";
    prev.setAttribute("aria-label", "Previous step");
    prev.append(chevron("M15 6l-6 6 6 6"));
    const status = el("span", "cs-sim-status");
    status.setAttribute("aria-live", "polite");
    const next = el("button", "cs-sim-control");
    next.type = "button";
    next.setAttribute("aria-label", "Next step");
    next.append(chevron("M9 6l6 6-6 6"));
    controls.append(prev, status, next);
    cue.append(controls);

    let index = 0;
    /** Update step chrome; optionally drive the embed (chevron / step click). */
    function applyStep(i, navigate) {
      index = Math.max(0, Math.min(steps.length - 1, i));
      const step = steps[index];
      buttons.forEach((button, bi) => {
        const on = bi === index;
        button.classList.toggle("is-active", on);
        if (on) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      cueBody.textContent = step.cue || step.label;
      status.textContent = index + 1 + " / " + steps.length;
      prev.disabled = index === 0;
      next.disabled = index === steps.length - 1;
      fig.dataset.shot = step.shot;
      if (!frame || !navigate) return;
      frame.dataset.base = study.shots + "&shot=" + step.shot;
      frame.title = step.label;
      const src = frame.dataset.base + "&theme=" + theme();
      if (frame.getAttribute("src") !== src) frame.src = src;
    }

    function go(i) {
      applyStep(i, true);
    }

    /** Phone navigation → side panel (do not reload the live embed). */
    function syncFromEmbedShot(shot) {
      const i = steps.findIndex((step) => step.shot === shot);
      if (i < 0 || i === index) return;
      applyStep(i, false);
    }

    window.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || data.type !== "landstarone-shot" || typeof data.shot !== "string") return;
      if (frame && event.source && event.source !== frame.contentWindow) return;
      syncFromEmbedShot(data.shot);
    });

    prev.addEventListener("click", () => go(index - 1));
    next.addEventListener("click", () => go(index + 1));
    stage.append(nav, fig, cue);
    block.append(stage);
    go(0);
  }

  /** Left/right length brackets flanking the phone (shortened vs to-scale). */
  function trailerLengthBrackets() {
    const make = (side, label) => {
      const bracket = el("div", "cs-scale-bracket cs-scale-bracket--" + side);
      bracket.setAttribute("aria-hidden", "true");
      const rail = el("div", "cs-scale-bracket-rail");
      rail.append(el("span", "cs-scale-bracket-cap cs-scale-bracket-cap--start"));
      rail.append(el("span", "cs-scale-bracket-line"));
      rail.append(el("span", "cs-scale-bracket-cap cs-scale-bracket-cap--end"));
      bracket.append(rail);
      bracket.append(el("span", "cs-scale-bracket-label", label));
      return bracket;
    };
    const wrap = el("div", "cs-scale-brackets");
    wrap.append(make("short", "In the UI"));
    wrap.append(make("full", "To scale"));
    return wrap;
  }

  /**
   * Pin both brackets to the hitch (trailer bottom) and size the short
   * bracket to the on-screen trailer; full bracket uses natural length ratio.
   */
  function alignScaleBrackets(visual) {
    const fig = visual.querySelector(".cs-show-shot--detail");
    const outer = fig && fig.querySelector("iframe");
    const shortB = visual.querySelector(".cs-scale-bracket--short");
    const fullB = visual.querySelector(".cs-scale-bracket--full");
    if (!fig || !outer || !shortB || !fullB) return;

    const place = () => {
      try {
        const app = outer.contentDocument && outer.contentDocument.querySelector("iframe");
        const trailer =
          app &&
          app.contentDocument &&
          app.contentDocument.querySelector(".truck-trailer");
        if (!trailer) return false;
        const visualR = visual.getBoundingClientRect();
        const figR = fig.getBoundingClientRect();
        const outerR = outer.getBoundingClientRect();
        const appR = app.getBoundingClientRect();
        const t = trailer.getBoundingClientRect();
        const trailerBottom = outerR.top + appR.top + t.bottom;
        const trailerTop = outerR.top + appR.top + t.top;
        const bottom = Math.max(0, visualR.bottom - trailerBottom);
        const shortH = Math.max(24, trailerBottom - trailerTop);
        /* Paper trailer 400 vs compressed ~154 in the product UI */
        const fullH = Math.round(shortH * (400 / 154));
        const gap = 8;

        shortB.style.bottom = bottom + "px";
        fullB.style.bottom = bottom + "px";
        shortB.style.height = shortH + "px";
        fullB.style.height = fullH + "px";
        shortB.style.left = "auto";
        shortB.style.right = visualR.right - figR.left + gap + "px";
        fullB.style.right = "auto";
        fullB.style.left = figR.right - visualR.left + gap + "px";
        return true;
      } catch (err) {
        return false;
      }
    };

    let tries = 0;
    const kick = () => {
      if (place()) return;
      const id = window.setInterval(() => {
        tries += 1;
        if (place() || tries > 50) window.clearInterval(id);
      }, 120);
    };

    const onOuterLoad = () => {
      try {
        const app = outer.contentDocument && outer.contentDocument.querySelector("iframe");
        if (app) app.addEventListener("load", kick, { once: true });
      } catch (err) {
        /* ignore */
      }
      window.setTimeout(kick, 80);
    };

    if (outer.contentDocument && outer.contentDocument.readyState === "complete") {
      onOuterLoad();
    } else {
      outer.addEventListener("load", onOuterLoad, { once: true });
    }
    window.addEventListener("resize", place);
  }

  function mediaShot(media, label, extra, asContext, caption) {
    const classes = ["cs-show-shot"];
    if (extra) classes.push(extra);
    if (media.kind === "gallery") classes.push("cs-show-shot--gallery");
    else if (media.fit) classes.push("cs-show-shot--fit");
    else if (media.kind !== "video" && !asContext) classes.push("cs-show-shot--contain");
    const fig = el("figure", classes.join(" "));
    if (media.kind === "gallery") {
      media.items.forEach((item, index) => {
        const img = el("img", "cs-show-media");
        img.src = item.src;
        img.alt = label ? `${label} (${index + 1})` : "";
        img.loading = "lazy";
        img.decoding = "async";
        fig.append(img);
      });
    } else if (media.kind === "video") {
      const video = el("video", "cs-show-media");
      video.src = media.src;
      if (media.poster) video.poster = media.poster;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("aria-label", label);
      fig.append(video);
    } else {
      const img = el("img", "cs-show-media");
      img.src = media.src;
      img.alt = media.alt != null ? media.alt : label;
      img.loading = "lazy";
      img.decoding = "async";
      fig.append(img);
    }
    if (caption) fig.append(el("figcaption", "cs-show-caption", caption));
    return fig;
  }

  function readHead() {
    const head = el("header", "cs-read-head");
    const eyebrow = el("p", "cs-read-eyebrow");
    eyebrow.append(el("span", "cs-read-name", study.name));
    if (study.tag) {
      const tag = el(study.strike ? "s" : "span", "cs-read-tag", study.tag);
      eyebrow.append(tag);
    }
    head.append(eyebrow, el("h1", "cs-read-title", study.tagline));
    return head;
  }

  function buildShowcase() {
    article = el("div", "cs-article cs-article--showcase");
    const read = el("article", "cs-show");
    const hero = el("header", "cs-show-hero");
    if (study.hero) {
      hero.append(readHead(), mediaShot(study.hero, study.name, "cs-show-shot--context", true));
    } else if (study.shots) {
      hero.append(readHead(), shotFrame("context", study.name, "cs-show-shot--context"));
    } else {
      const firstMedia = study.sections.find((section) => section.media);
      if (firstMedia) {
        hero.append(readHead(), mediaShot(firstMedia.media, study.name, "cs-show-shot--context", true));
      } else {
        hero.append(readHead());
      }
    }
    read.append(hero);

    study.sections.forEach((section) => {
      const right = section.side === "right";
      const split = section.layout === "split";
      const decisions = section.layout === "decisions";
      const quad = section.layout === "quad";
      const simulate = section.layout === "simulate";
      /* Quiet layout is layout-only; soft/quiet tone only lowers type */
      const quiet = section.layout === "quiet";
      const soft = section.tone === "soft" || section.tone === "quiet";
      const block = el(
        "section",
        "cs-show-section" +
          (right ? " cs-show-section--right" : "") +
          (split ? " cs-show-section--split" : "") +
          (decisions ? " cs-show-section--decisions" : "") +
          (quad ? " cs-show-section--quad" : "") +
          (simulate ? " cs-show-section--simulate" : "") +
          (quiet ? " cs-show-section--quiet" : "") +
          (soft ? " cs-show-section--soft" : "") +
          (section.insert ? " cs-show-section--insert" : " cs-show-section--primary")
      );
      /* Compact footnote: narrative cluster + supporting phone (not equal split) */
      if (quiet) {
        const row = el("div", "cs-quiet");
        const copy = el("div", "cs-read-section cs-show-copy cs-quiet-copy");
        copy.append(el("h2", "cs-show-heading", section.heading));
        section.nodes.forEach((node) => copy.append(node));
        row.append(copy);
        if (section.shot && study.shots) {
          row.append(
            shotFrame(
              section.shot,
              section.liveLabel || section.heading,
              "cs-show-shot--quiet",
              "",
              /* sink: width-scaled top pin like Details; CSS mask does soft fade */
              "sink",
              "",
              section.caption,
            ),
          );
        } else if (section.media) {
          row.append(
            mediaShot(
              section.media,
              section.liveLabel || section.heading,
              "cs-show-shot--quiet",
              false,
              section.caption,
            ),
          );
        }
        block.append(row);
        read.append(block);
        return;
      }
      if (simulate) {
        const intro = el("div", "cs-show-intro");
        intro.append(el("h2", "cs-show-heading", section.heading));
        const lede = section.nodes.find((node) => node.classList.contains("case-sim-lede"));
        if (lede) {
          const copy = el("div", "cs-read-section cs-show-copy");
          const col = el("div", "cs-show-col");
          col.append(lede);
          copy.append(col);
          intro.append(copy);
        }
        block.append(intro);
        mountSimulate(block, section);
        read.append(block);
        return;
      }
      if (split) {
        const copy = el("div", "cs-read-section cs-show-copy");
        const col = el("div", "cs-show-col");
        col.append(el("h2", "cs-show-heading", section.heading));
        section.nodes.forEach((node) => col.append(node));
        if (col.childElementCount) copy.append(col);
        const row = el("div", "cs-show-split");
        if (copy.childElementCount) row.append(copy);
        if (section.shot && study.shots) {
          /* Soft keeps quieter type only — phone size matches The problem split. */
          const fig = shotFrame(
            section.shot,
            section.liveLabel || section.heading,
            "cs-show-shot--split",
            "",
            section.shotFade || "bottom",
            section.shotCrop || "",
            section.caption,
          );
          row.append(fig);
        } else if (section.media) {
          const fig = mediaShot(
            section.media,
            section.liveLabel || section.heading,
            "cs-show-shot--split",
            false,
            section.caption,
          );
          row.append(fig);
        }
        block.append(row);
        read.append(block);
        return;
      }

      if (decisions) {
        const intro = el("div", "cs-show-intro");
        intro.append(el("h2", "cs-show-heading", section.heading));
        block.append(intro);
        const stack = el("div", "cs-decision-stack");
        section.nodes.forEach((node) => {
          if (!node.classList.contains("case-decision")) return;
          const row = el("div", "cs-decision-row");
          const copy = el("div", "cs-read-section cs-show-copy cs-decision-copy");
          copy.append(node);
          row.append(copy);
          const shot = node.dataset.shot || "";
          const focus = node.dataset.focus || "";
          const label = node.dataset.liveLabel || section.heading;
          /* Swipe / legal: phone with top fade. Drop: bare trailer card, no phone/fade.
           * Otherwise honor data-shot-fade (e.g. Webex soft-crop bottoms). */
          const fade =
            focus === "swipe" || focus === "legal"
              ? "top"
              : focus === "drop"
                ? ""
                : node.dataset.shotFade || "";
          const shotClass =
            focus === "drop"
              ? "cs-show-shot--decision cs-show-shot--decision-card"
              : "cs-show-shot--decision";
          if (shot && study.shots) {
            const fig = shotFrame(shot, label, shotClass, "", fade, "", "");
            row.append(fig);
          }
          stack.append(row);
        });
        block.append(stack);
        read.append(block);
        return;
      }

      /* Linear-style 2×2: title + line + phone per cell */
      if (quad) {
        const intro = el("div", "cs-show-intro");
        intro.append(el("h2", "cs-show-heading", section.heading));
        block.append(intro);
        const grid = el("div", "cs-detail-grid");
        section.nodes.forEach((node) => {
          if (!node.classList.contains("case-detail")) return;
          const diagram = node.dataset.diagram || "";
          const cell = el(
            "div",
            "cs-detail-cell" + (diagram ? " cs-detail-cell--" + diagram : ""),
          );
          const copy = el("div", "cs-detail-copy");
          const title = node.querySelector("h3");
          const body = node.querySelector("p");
          if (title) copy.append(el("h3", "cs-detail-title", title.textContent.trim()));
          if (body) copy.append(el("p", "cs-detail-body", body.textContent.trim()));
          cell.append(copy);
          const shot = node.dataset.shot || "";
          const fade = node.dataset.shotFade || "bottom";
          const label = node.dataset.liveLabel || (title ? title.textContent.trim() : section.heading);
          if (shot && study.shots) {
            const fig = shotFrame(shot, label, "cs-show-shot--detail", "", fade, "", "");
            if (diagram === "trailer-length") {
              const visual = el("div", "cs-detail-visual cs-detail-visual--scale");
              const brackets = trailerLengthBrackets();
              visual.append(brackets.firstElementChild);
              visual.append(fig);
              visual.append(brackets.lastElementChild);
              cell.append(visual);
              alignScaleBrackets(visual);
            } else {
              cell.append(fig);
            }
          }
          grid.append(cell);
        });
        block.append(grid);
        read.append(block);
        return;
      }

      let intro = el("div", "cs-show-intro");
      intro.append(el("h2", "cs-show-heading", section.heading));
      let copy = el("div", "cs-read-section cs-show-copy");
      let left = el("div", "cs-show-col");
      let rightCol = el("div", "cs-show-col");
      const points = el("div", "cs-show-points cs-show-copy");
      const cols = section.layout === "cols";
      const single = section.layout === "single";
      let bodyIndex = 0;
      let lastBodyCol = left;
      const flushCopy = () => {
        if (left.childElementCount) copy.append(left);
        if (cols) {
          if (points.childElementCount) {
            points.classList.add("cs-show-points--aside");
            copy.append(points);
          }
        } else if (rightCol.childElementCount) {
          copy.append(rightCol);
        }
        if (copy.childElementCount) intro.append(copy);
        if (intro.childElementCount) block.append(intro);
        // Reset buckets for content after a timeline
        copy = el("div", "cs-read-section cs-show-copy");
        left = el("div", "cs-show-col");
        rightCol = el("div", "cs-show-col");
        intro = el("div", "cs-show-intro");
        bodyIndex = 0;
        lastBodyCol = left;
      };
      let customFigure = null;
      section.nodes.forEach((node) => {
        if (
          node.classList.contains("case-timeline") ||
          node.classList.contains("case-path-cards") ||
          node.classList.contains("case-photo-cards")
        ) {
          flushCopy();
          block.append(node);
          return;
        }
        /* Inline custom figure (e.g. Webex stream graphic) mounts on the stage */
        if (node.classList.contains("case-figure")) {
          customFigure = node;
          return;
        }
        /* case-point--body stays in the copy column; other points go aside */
        if (node.classList.contains("case-point") && !node.classList.contains("case-point--body")) {
          points.append(node);
          return;
        }
        /* Keep expand/collapse with the lede it follows — don't alternate it to the other col */
        if (node.classList.contains("case-section-more")) {
          lastBodyCol.append(node);
          return;
        }
        if (cols || single) {
          lastBodyCol = left;
          left.append(node);
          return;
        }
        const col = bodyIndex % 2 === 0 ? left : rightCol;
        node.style.order = String(bodyIndex);
        col.append(node);
        lastBodyCol = col;
        bodyIndex += 1;
      });
      flushCopy();
      const hasShot = Boolean((section.shot && study.shots) || section.media || customFigure);
      const overlayPoints = !cols && points.childElementCount;
      if (hasShot || overlayPoints) {
        const stage = el("div", "cs-show-stage");
        if (section.shot && study.shots) {
          const extras = [
            overlayPoints ? "" : "cs-show-shot--full",
            section.shotFrame === "panel" ? "cs-show-shot--panel" : "",
          ]
            .filter(Boolean)
            .join(" ");
          const fig = shotFrame(
            section.shot,
            section.liveLabel || section.heading,
            extras,
            overlayPoints ? (right ? "left" : "right") : "",
            section.shotFade || "",
            "",
            section.caption,
          );
          if (section.shotRatio) fig.style.setProperty("--shot-ratio", section.shotRatio);
          stage.append(fig);
        } else if (section.media) {
          const fig = mediaShot(
            section.media,
            section.liveLabel || section.heading,
            overlayPoints ? "" : "cs-show-shot--full",
            false,
            section.caption,
          );
          if (section.shotRatio) fig.style.setProperty("--shot-ratio", section.shotRatio);
          stage.append(fig);
        } else if (customFigure) {
          customFigure.classList.add("cs-show-shot", "cs-show-shot--figure");
          if (!overlayPoints) customFigure.classList.add("cs-show-shot--full");
          if (section.shotRatio) customFigure.style.setProperty("--shot-ratio", section.shotRatio);
          stage.append(customFigure);
        }
        if (overlayPoints) stage.append(points);
        block.append(stage);
      }
      read.append(block);
    });

    article.append(read);
    body.append(article);
    initSectionMore(article);
  }

  function buildArticle() {
    if (article) return;
    return buildShowcase();
  }

  new MutationObserver(() => {
    document.querySelectorAll("iframe.cs-read-live").forEach((frame) => {
      const src = frame.dataset.base + "&theme=" + theme();
      if (frame.getAttribute("src") !== src) frame.src = src;
    });
  }).observe(root, { attributes: true, attributeFilter: ["class"] });

  /* ---------- Password ---------- */

  async function check(password) {
    const cfg = window.RB_ANALYTICS || {};
    const endpoint = (cfg.endpoint || "").replace(/\/+$/, "");
    if (!endpoint) return password.length > 0;
    const res = await fetch(endpoint + "/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ password }),
      mode: "cors",
      credentials: "omit",
    });
    const data = await res.json().catch(() => ({}));
    return Boolean(data.ok);
  }

  function unlock() {
    body.classList.remove("cs-locked");
    const gate = document.querySelector(".cs-gate");
    if (gate) gate.remove();
  }

  function showGate(message) {
    if (document.querySelector(".cs-gate")) return;
    const gate = el("div", "cs-gate");
    const card = el("div", "cs-gate-card");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-label", study.name + " sign in");
    const form = el("form", "cs-gate-form");
    const input = el("input", "cs-gate-input");
    input.type = "password";
    input.name = "password";
    input.autocomplete = "current-password";
    input.placeholder = "Password";
    input.required = true;
    const error = el("p", "cs-gate-error", message || "Incorrect password");
    error.hidden = !message;
    const actions = el("div", "cs-gate-actions");
    const cancel = el("a", "cs-gate-cancel", "Cancel");
    cancel.href = "index.html";
    const submit = el("button", "cs-gate-submit", "Enter");
    submit.type = "submit";
    actions.append(cancel, submit);
    form.append(input, error, actions);
    card.append(
      el("p", "cs-gate-kicker", "Protected"),
      el("h1", "cs-gate-title", study.name),
      el("p", "cs-gate-copy", "Enter the password to open this case study."),
      form
    );
    gate.append(card);
    body.append(gate);
    input.focus();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const password = input.value;
      error.hidden = true;
      let ok = false;
      try {
        ok = await check(password);
      } catch (_) {
        error.textContent = "Can’t reach the server";
        error.hidden = false;
        return;
      }
      if (!ok) {
        error.textContent = "Incorrect password";
        error.hidden = false;
        input.select();
        return;
      }
      sessionStorage.setItem(PASS_KEY, password);
      unlock();
    });
  }

  if (isProtected) {
    body.classList.add("cs-locked");
    const stored = sessionStorage.getItem(PASS_KEY);
    if (!stored) showGate();
    else {
      check(stored)
        .then((ok) => (ok ? unlock() : showGate()))
        .catch(() => showGate("Can’t reach the server"));
    }
  }

  /* Progressive disclosure: button + CSS grid (survives section clone/reparent). */
  function setSectionMore(wrap, open) {
    if (!wrap) return;
    wrap.classList.toggle("is-open", open);
    const toggle = wrap.querySelector(":scope > .case-section-more-toggle");
    const inner = wrap.querySelector(":scope > .case-section-more-collapse > .case-section-more-inner");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (inner) {
      if (open) inner.removeAttribute("inert");
      else inner.setAttribute("inert", "");
    }
  }

  function initSectionMore(scope) {
    if (!scope) return;
    scope.querySelectorAll(".case-section-more").forEach((wrap) => setSectionMore(wrap, false));
  }

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".case-section-more-toggle");
    if (!toggle) return;
    const wrap = toggle.closest(".case-section-more");
    if (!wrap) return;
    setSectionMore(wrap, !wrap.classList.contains("is-open"));
  });

  clearLegacyView();
  buildArticle();
  playVideos(article, true);

  /* Source markup is fully cloned into the article; drop it so its media stops loading */
  source.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.removeAttribute("autoplay");
  });
  source.remove();
})();
