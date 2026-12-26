// Yorum kartlarını sonsuz döngüde kaydırır; fare üstündeyken yavaşlar
export function initMarquee(gsap, { isDesktop }) {
  const root = document.querySelector("[data-marquee]");
  const track = root?.querySelector(".marquee__track");
  if (!track) return;

  // Kesintisiz döngü için içeriği bir kez kopyala (ekran okuyucudan gizli)
  if (!track.dataset.cloned) {
    [...track.children].forEach((li) => {
      const clone = li.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    track.dataset.cloned = "true";
  }

  const tween = gsap.to(track, {
    xPercent: -50,
    ease: "none",
    duration: isDesktop ? 40 : 30,
    repeat: -1,
  });

  const slow = () => gsap.to(tween, { timeScale: 0.2, duration: 0.6, overwrite: true });
  const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6, overwrite: true });
  root.addEventListener("mouseenter", slow);
  root.addEventListener("mouseleave", resume);
  root.addEventListener("focusin", slow);
  root.addEventListener("focusout", resume);

  return () => {
    root.removeEventListener("mouseenter", slow);
    root.removeEventListener("mouseleave", resume);
    root.removeEventListener("focusin", slow);
    root.removeEventListener("focusout", resume);
  };
}
