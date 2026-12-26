// Bölümlerdeki [data-reveal] öğeleri görünür alana girince yumuşakça belirir
export function initReveal(gsap, ScrollTrigger, { isDesktop }) {
  const distance = isDesktop ? 36 : 20;
  gsap.set("[data-reveal]", { autoAlpha: 0, y: distance });

  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.1, overwrite: true }),
  });
}
