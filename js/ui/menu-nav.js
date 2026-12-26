// Menü sayfası: ekrandaki kategorinin kısayolunu işaretler ve şeritte görünür tutar
export function initMenuNav() {
  const list = document.querySelector("[data-menu-nav] ul");
  if (!list) return;

  const links = new Map([...list.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const setActive = (id) => {
    const link = links.get(id);
    if (!link || link.hasAttribute("aria-current")) return;
    links.forEach((a) => a.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "true");
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left, behavior: reduce.matches ? "auto" : "smooth" });
  };

  // Ekranın üst üçte birindeki ince banda giren kategori aktiftir
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: "-33% 0px -66% 0px" }
  );
  document.querySelectorAll("[data-menu-cat]").forEach((el) => io.observe(el));
  setActive(links.keys().next().value);
}
