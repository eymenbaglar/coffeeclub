// "Kahveni yakından tanı" sahnesi.
// Logolu kupa ortada; malzeme baloncukları çizgilerle kupaya bağlı, hafifçe yüzer, üstüne gelince büyür.
// Masaüstü: bölüm sabitlenir (pin), kaydırdıkça sıradaki kahve gelir.
// Mobil/tablet: görünürken kendiliğinden döner (kullanıcı dokununca durur), oklar ve noktalarla gezilir.
// Hareket azaltılmışsa: geçişler anında, yüzme/pin/otomatik oynatma yok.
import { COFFEES } from "../data/coffees.js";

const SLOTS = ["tl", "tr", "br", "bl"];
// Çizgilerin kupada başladığı noktalar (kupa fotoğrafı kutusuna göre oran)
const MUG_ANCHORS = {
  tl: [0.07, 0.24],
  tr: [0.68, 0.17],
  br: [0.95, 0.46],
  bl: [0.1, 0.68],
};
const AUTOPLAY_MS = 4500;

export function initMotionStage(gsap, ScrollTrigger, conditions = {}) {
  const section = document.querySelector("[data-motion-stage]");
  if (!section) return;

  const $ = (sel) => section.querySelector(sel);
  const pinEl = $("[data-ms-pin]");
  const stage = $("[data-ms-stage]");
  const mug = $("[data-ms-mug]");
  const linesSvg = $("[data-ms-lines]");
  const mugImgs = Object.fromEntries([...section.querySelectorAll("[data-mug]")].map((img) => [img.dataset.mug, img]));
  const info = $("[data-ms-info]");
  const dotsWrap = $("[data-ms-dots]");
  const bubbles = Object.fromEntries(SLOTS.map((s) => [s, $(`[data-bubble="${s}"]`)]));
  const lines = Object.fromEntries(SLOTS.map((s) => [s, $(`[data-line="${s}"]`)]));
  const text = {
    index: $("[data-ms-index]"),
    total: $("[data-ms-total]"),
    name: $("[data-ms-name]"),
    meta: $("[data-ms-meta]"),
    desc: $("[data-ms-desc]"),
  };

  const animated = Boolean(gsap) && !conditions.reduceMotion;
  const pinned = animated && Boolean(conditions.isDesktop);
  const cleanups = [];
  const on = (el, type, fn, opts) => {
    el.addEventListener(type, fn, opts);
    cleanups.push(() => el.removeEventListener(type, fn, opts));
  };

  let current = 0;
  const pad = (n) => String(n + 1).padStart(2, "0");

  // ---------- İçerik ----------
  dotsWrap.innerHTML = "";
  const dots = COFFEES.map((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ms__dot";
    b.setAttribute("aria-label", c.name);
    dotsWrap.appendChild(b);
    return b;
  });
  text.total.textContent = pad(COFFEES.length - 1);

  function renderContent(i) {
    const c = COFFEES[i];
    text.index.textContent = pad(i);
    text.name.textContent = c.name;
    text.meta.textContent = c.meta;
    text.desc.textContent = c.desc;
    dots.forEach((d, j) => d.setAttribute("aria-current", String(i === j)));

    SLOTS.forEach((slot, j) => {
      const ing = c.ingredients[j];
      const li = bubbles[slot];
      if (!ing) {
        li.setAttribute("data-empty", "");
        li.setAttribute("aria-hidden", "true");
        return;
      }
      li.removeAttribute("data-empty");
      li.removeAttribute("aria-hidden");
      li.querySelector("use").setAttribute("href", `#${ing.icon}`);
      li.querySelector(".bubble__label").textContent = ing.label;
      let badge = li.querySelector(".bubble__badge");
      if (ing.badge) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "bubble__badge";
          li.querySelector("[data-bubble-body]").appendChild(badge);
        }
        badge.textContent = ing.badge;
      } else if (badge) {
        badge.remove();
      }
    });
  }

  // Kahveye ait kupa fotoğrafı: aktif olan görünür, diğerleri gizli
  function setMugInstant(i) {
    const id = COFFEES[i].id;
    Object.entries(mugImgs).forEach(([key, img]) => {
      const on = key === id;
      img.classList.toggle("is-active", on);
      img.style.opacity = on ? 1 : 0;
      img.alt = on ? `CoffeeClub logolu kupada ${COFFEES[i].name}` : "";
      img.toggleAttribute("aria-hidden", !on);
    });
  }

  const activeSlots = (i) => SLOTS.filter((_, j) => COFFEES[i].ingredients[j]);
  const activeBubbles = (i) => activeSlots(i).map((s) => bubbles[s]);
  const activeLines = (i) => activeSlots(i).map((s) => lines[s]);

  // ---------- Çizgiler: kupadan baloncuğun kenarına ----------
  function updateLines() {
    // önce tüm okumalar, sonra tüm yazmalar (layout thrashing olmasın)
    const sr = stage.getBoundingClientRect();
    const mr = mug.getBoundingClientRect();
    const reads = SLOTS.map((slot) => {
      const br = bubbles[slot].querySelector("[data-bubble-body]").getBoundingClientRect();
      return { slot, br };
    });
    reads.forEach(({ slot, br }) => {
      const [ax, ay] = MUG_ANCHORS[slot];
      const sx = mr.left - sr.left + mr.width * ax;
      const sy = mr.top - sr.top + mr.height * ay;
      const cx = br.left - sr.left + br.width / 2;
      const cy = br.top - sr.top + br.height / 2;
      const r = br.width / 2;
      const dx = sx - cx;
      const dy = sy - cy;
      const len = Math.hypot(dx, dy) || 1;
      const ex = cx + (dx / len) * r;
      const ey = cy + (dy / len) * r;
      // hafif kavisli çizgi (çizimdeki gibi)
      const qx = (sx + ex) / 2;
      const qy = sy + (ey - sy) * 0.15;
      lines[slot].setAttribute("d", `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    });
  }

  const resizeLinesSvg = () => {
    linesSvg.setAttribute("viewBox", `0 0 ${stage.clientWidth} ${stage.clientHeight}`);
    updateLines();
  };
  const ro = new ResizeObserver(resizeLinesSvg);
  ro.observe(stage);
  cleanups.push(() => ro.disconnect());

  // ---------- Statik mod (GSAP yok veya hareket azaltılmış) ----------
  function goStatic(i) {
    current = (i + COFFEES.length) % COFFEES.length;
    renderContent(current);
    setMugInstant(current);
    SLOTS.forEach((s) => (lines[s].style.visibility = bubbles[s].hasAttribute("data-empty") ? "hidden" : "visible"));
    requestAnimationFrame(updateLines);
  }

  if (!animated) {
    goStatic(0);
    on($("[data-ms-prev]"), "click", () => goStatic(current - 1));
    on($("[data-ms-next]"), "click", () => goStatic(current + 1));
    dots.forEach((d, i) => on(d, "click", () => goStatic(i)));
    return () => cleanups.forEach((fn) => fn());
  }

  // ---------- Animasyonlu mod ----------
  renderContent(0);
  setMugInstant(0);
  gsap.set(Object.values(bubbles), { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%" });
  gsap.set(Object.values(lines), { strokeDashoffset: 1, autoAlpha: 0 });
  gsap.set(info, { autoAlpha: 0, y: 20 });

  // Yüzme: her baloncuk kendi ritminde hafifçe süzülür
  const floats = SLOTS.map((slot) => {
    const el = bubbles[slot].querySelector("[data-bubble-float]");
    return gsap.to(el, {
      x: () => gsap.utils.random(-7, 7),
      y: () => gsap.utils.random(-10, 10),
      rotation: () => gsap.utils.random(-4, 4),
      duration: () => gsap.utils.random(2.4, 3.6),
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      repeatRefresh: true,
      paused: true,
    });
  });

  // Hover: baloncuk hafifçe büyür
  SLOTS.forEach((slot) => {
    const body = bubbles[slot].querySelector("[data-bubble-body]");
    const grow = () => gsap.to(body, { scale: 1.14, duration: 0.35, ease: "back.out(2.5)", overwrite: "auto" });
    const shrink = () => gsap.to(body, { scale: 1, duration: 0.4, ease: "power2.out", overwrite: "auto" });
    on(body, "pointerenter", grow);
    on(body, "pointerleave", shrink);
  });

  // Çizgiler yüzen baloncukları takip etsin: yalnızca bölüm görünürken çalışır
  let tickerOn = false;
  const setActive = (active) => {
    if (active === tickerOn) return;
    tickerOn = active;
    if (active) {
      gsap.ticker.add(updateLines);
      floats.forEach((t) => t.play());
    } else {
      gsap.ticker.remove(updateLines);
      floats.forEach((t) => t.pause());
    }
  };
  cleanups.push(() => gsap.ticker.remove(updateLines));

  // Giriş: çizgiler çizilir, baloncuklar sırayla açılır
  function inTimeline(i) {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(info, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0)
      .fromTo(mug, { rotation: -3 }, { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" }, 0)
      .fromTo(activeLines(i), { strokeDashoffset: 1, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 0.55, duration: 0.55, stagger: 0.08 }, 0.1)
      .fromTo(
        activeBubbles(i),
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(1.8)", stagger: 0.09 },
        0.35
      );
    return tl;
  }

  // Çıkış: baloncuklar küçülür, çizgiler geri çekilir, metin kayar
  function outTimeline(i) {
    const tl = gsap.timeline({ defaults: { ease: "power2.in" } });
    tl.to(activeBubbles(i), { scale: 0, autoAlpha: 0, duration: 0.3, stagger: 0.05 }, 0)
      .to(activeLines(i), { strokeDashoffset: 1, autoAlpha: 0, duration: 0.3, stagger: 0.04 }, 0)
      .to(info, { autoAlpha: 0, y: -16, duration: 0.3 }, 0);
    return tl;
  }

  // Kupa: eski fotoğraf solarken yenisi hafif büyüyerek gelir, kupa küçük bir zıplama yapar
  function mugTimeline(i) {
    const id = COFFEES[i].id;
    const tl = gsap.timeline();
    Object.entries(mugImgs).forEach(([key, img]) => {
      const on = key === id;
      img.classList.toggle("is-active", on);
      img.alt = on ? `CoffeeClub logolu kupada ${COFFEES[i].name}` : "";
      img.toggleAttribute("aria-hidden", !on);
      if (on) tl.fromTo(img, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 0.15);
      else tl.to(img, { opacity: 0, duration: 0.35, ease: "power2.in" }, 0);
    });
    tl.fromTo(mug, { y: 0 }, { y: -8, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 }, 0);
    return tl;
  }

  let transition = null;
  let introPlayed = false;

  function go(i) {
    const next = (i + COFFEES.length) % COFFEES.length;
    if (next === current && introPlayed) return;
    const prev = current;
    current = next;
    dots.forEach((d, j) => d.setAttribute("aria-current", String(next === j)));

    transition?.kill();
    transition = gsap.timeline();
    if (introPlayed) {
      transition.add(outTimeline(prev), 0).add(mugTimeline(next), 0.1);
    } else {
      // Sayfa sahnenin ortasında açıldıysa ilk kahve 0 olmayabilir: kupayı hemen eşitle
      setMugInstant(next);
    }
    transition
      .add(() => {
        renderContent(next);
        gsap.set(Object.values(lines), { strokeDashoffset: 1, autoAlpha: 0 });
        gsap.set(Object.values(bubbles), { scale: 0, autoAlpha: 0 });
        updateLines();
      })
      .add(inTimeline(next));
    introPlayed = true;
  }

  // ---------- Gezinme ----------
  let st;
  if (pinned) {
    pinEl.classList.add("is-pinned");
    cleanups.push(() => pinEl.classList.remove("is-pinned"));
    const steps = COFFEES.length - 1;
    st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * 0.85 * steps}`,
      pin: true,
      anticipatePin: 1,
      snap: { snapTo: 1 / steps, duration: { min: 0.25, max: 0.6 }, delay: 0.15, ease: "power1.inOut" },
      onUpdate: (self) => {
        const idx = Math.round(self.progress * steps);
        if (idx !== current) go(idx);
      },
    });
    // Ok ve noktalar kaydırma konumunu ilgili kahveye taşır
    const scrollToIndex = (i) => {
      const idx = (i + COFFEES.length) % COFFEES.length;
      window.scrollTo({ top: st.start + (st.end - st.start) * (idx / steps) + 1 });
    };
    on($("[data-ms-prev]"), "click", () => scrollToIndex(current - 1));
    on($("[data-ms-next]"), "click", () => scrollToIndex(current + 1));
    dots.forEach((d, i) => on(d, "click", () => scrollToIndex(i)));

    // Bölüme ilk yaklaşıldığında giriş animasyonu
    ScrollTrigger.create({
      trigger: section,
      start: "top 65%",
      once: true,
      onEnter: () => go(current),
    });
    // Pin aktif değilken (bölümün üstü/altı) da yüzme ve çizgi takibi görünür alanda sürsün
    // Bitiş, pin süresini de kapsamalı (bölümün kendi "bottom"u pin boyunca kaymaz)
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: () => st.end + window.innerHeight,
      onToggle: (self) => setActive(self.isActive),
    });
  } else {
    // Mobil/tablet: görünürken otomatik döner; kullanıcı etkileşince durur
    let timer = null;
    let userStopped = false;
    const stopAuto = () => {
      clearInterval(timer);
      timer = null;
    };
    // Otomatik dönüşte ekran okuyucu her değişimi okumasın; kullanıcı gezinince okusun
    const startAuto = () => {
      if (userStopped || timer) return;
      info.setAttribute("aria-live", "off");
      timer = setInterval(() => go(current + 1), AUTOPLAY_MS);
    };
    const manual = (fn) => () => {
      userStopped = true;
      stopAuto();
      info.setAttribute("aria-live", "polite");
      fn();
    };
    on($("[data-ms-prev]"), "click", manual(() => go(current - 1)));
    on($("[data-ms-next]"), "click", manual(() => go(current + 1)));
    dots.forEach((d, i) => on(d, "click", manual(() => go(i))));
    on(stage, "pointerdown", () => {
      userStopped = true;
      stopAuto();
    });
    cleanups.push(stopAuto);

    ScrollTrigger.create({
      trigger: stage,
      start: "top 75%",
      end: "bottom 20%",
      onToggle: (self) => {
        setActive(self.isActive);
        if (self.isActive) {
          if (!introPlayed) go(current);
          startAuto();
        } else {
          stopAuto();
        }
      },
    });
  }

  return () => {
    setActive(false);
    transition?.kill();
    cleanups.forEach((fn) => fn());
  };
}
