// Hero giriş animasyonu: fotoğraf hafif zoom-out, metinler sırayla yukarı kayarak gelir
export function initHero(gsap, { isDesktop }) {
  const img = document.querySelector(".hero__media img");
  const items = gsap.utils.toArray("[data-hero-item]");

  const tl = gsap.timeline({ defaults: { duration: 0.9 } });
  if (img) tl.from(img, { scale: isDesktop ? 1.12 : 1.06, duration: 1.8, ease: "power2.out" }, 0);
  tl.fromTo(items, { autoAlpha: 0, y: isDesktop ? 40 : 24 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, 0.25);
  return tl;
}
