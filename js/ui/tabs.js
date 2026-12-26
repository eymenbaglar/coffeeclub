// Erişilebilir sekmeler (WAI-ARIA tabs) + seçili sekmenin altında kayan pill gösterge
export function initTabs(gsap) {
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const list = root.querySelector('[role="tablist"]');
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const indicator = root.querySelector("[data-tabs-indicator]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const moveIndicator = (tab, instant = false) => {
      if (!indicator) return;
      const props = { x: tab.offsetLeft, width: tab.offsetWidth };
      if (gsap && !instant && !reduce.matches) {
        gsap.to(indicator, { ...props, duration: 0.45, ease: "power3.out", overwrite: true });
      } else if (gsap) {
        gsap.set(indicator, props);
      } else {
        indicator.style.transform = `translateX(${props.x}px)`;
        indicator.style.width = `${props.width}px`;
      }
    };

    const select = (tab, { focus = false, instant = false } = {}) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      moveIndicator(tab, instant);
      if (focus) tab.focus({ preventScroll: true });
      // Dar ekranda sekme listesi yatay kayar: seçili sekmeyi görünür yap (sayfayı dikey kaydırmadan)
      if (!instant) {
        const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
        list.scrollTo({ left, behavior: reduce.matches ? "auto" : "smooth" });
      }

      // Panel yüksekliği değişince alttaki bölümler kayar: tetikleyici konumlarını yenile
      if (!instant) window.ScrollTrigger?.refresh();

      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (gsap && panel && !instant && !reduce.matches) {
        gsap.fromTo(
          panel.querySelectorAll(".menu-card"),
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.06, overwrite: true }
        );
      }
    };

    tabs.forEach((tab) => tab.addEventListener("click", () => select(tab)));

    list.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select(tabs[(keys[e.key] + tabs.length) % tabs.length], { focus: true });
    });

    const current = () => tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
    select(current(), { instant: true });
    // Font yüklenince ve boyut değişince göstergeyi yeniden hizala
    document.fonts?.ready.then(() => moveIndicator(current(), true));
    new ResizeObserver(() => moveIndicator(current(), true)).observe(list);
  });
}
