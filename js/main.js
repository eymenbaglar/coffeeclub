import { initNav } from "./ui/nav.js";
import { initTabs } from "./ui/tabs.js";
import { initMenuList } from "./ui/menu-list.js";
import { initMenuNav } from "./ui/menu-nav.js";
import { initHero } from "./animations/hero.js";
import { initReveal } from "./animations/reveal.js";
import { initMarquee } from "./animations/marquee.js";
import { initMotionStage } from "./animations/motion-stage.js";

const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();

initNav();
// Ürünler sayfaya eklendikten sonra kısayollar ve animasyonlar kurulur
await initMenuList();
initMenuNav();

const { gsap, ScrollTrigger } = window;

if (!gsap || !ScrollTrigger) {
  // GSAP yüklenemediyse gizli başlayan içerikleri görünür yap, sahneyi statik çalıştır
  document.documentElement.classList.remove("js");
  initTabs(null);
  initMotionStage(null, null);
} else {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });

  initTabs(gsap);

  // Ekran boyutu ve hareket tercihi için tek bir matchMedia.
  // Koşul değişince GSAP bu bağlamdaki animasyonları/ScrollTrigger'ları geri alır; dönen fonksiyon da çağrılır.
  const mm = gsap.matchMedia();
  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const conditions = ctx.conditions;
      const cleanups = [];

      if (conditions.reduceMotion) {
        gsap.set("[data-reveal], [data-hero-item]", { autoAlpha: 1 });
        cleanups.push(initMotionStage(gsap, ScrollTrigger, conditions));
      } else {
        // Sayfadaki sırayla (yukarıdan aşağı) oluştur
        initHero(gsap, conditions);
        cleanups.push(initMotionStage(gsap, ScrollTrigger, conditions));
        initReveal(gsap, ScrollTrigger, conditions);
        cleanups.push(initMarquee(gsap, conditions));
      }

      return () => cleanups.forEach((fn) => fn?.());
    }
  );

  // Fontlar ve görseller yüklenince tetikleyici konumlarını yeniden hesapla
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
