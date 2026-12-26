// Menü sayfası: content/menu.json dosyasını okur, menu.html içindeki <template>'leri doldurur.
// Menüyü değiştirmek için bu dosyaya değil content/menu.json'a dokunulur (Pages CMS de onu düzenler).
const MENU_URL = "content/menu.json";

const TR_ASCII = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
// "Sıcak Kahveler" → "sicak-kahveler"; kategori bağlantılarının (#…) kimliği olur
const slugify = (text) =>
  text
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşü]/g, (ch) => TR_ASCII[ch])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// 120 → "₺120", 92.5 → "₺92,50". Fiyat girilmemişse yer tutucu gösterilir; 0 geçerli bir fiyattır
const formatPrice = (price) => {
  if (typeof price !== "number") return "₺—";
  const digits = Number.isInteger(price) ? 0 : 2;
  return `₺${price.toLocaleString("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
};

const clone = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);

function createItem({ name, desc, price, soldOut }) {
  const el = clone("tpl-menu-item");
  el.querySelector("h3").textContent = name;
  el.querySelector(".menu-item__price").textContent = soldOut ? "Tükendi" : formatPrice(price);
  el.classList.toggle("menu-item--sold-out", Boolean(soldOut));

  const descEl = el.querySelector("p");
  if (desc) descEl.textContent = desc;
  else descEl.remove();
  return el;
}

function createCategory({ name, items }, id) {
  const el = clone("tpl-menu-cat");
  const title = el.querySelector("h2");
  el.id = id;
  el.setAttribute("aria-labelledby", `cat-${id}`);
  title.id = `cat-${id}`;
  title.textContent = name;
  el.querySelector("ul").append(...items.map(createItem));
  return el;
}

function createNavLink({ name, shortName }, id) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = `#${id}`;
  a.textContent = shortName || name;
  li.append(a);
  return li;
}

export async function initMenuList() {
  const sheet = document.querySelector("[data-menu-sheet]");
  if (!sheet) return;

  try {
    // no-cache: tarayıcı her açılışta dosyanın değişip değişmediğini sorar, eski fiyat göstermez
    const res = await fetch(MENU_URL, { cache: "no-cache", signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`${MENU_URL}: ${res.status}`);
    const data = await res.json();

    const categories = data.categories.filter((c) => c.items?.length);
    const ids = categories.map((c, i) => slugify(c.shortName || c.name) || `kategori-${i + 1}`);
    const sections = categories.map((c, i) => createCategory(c, ids[i]));

    // İlk kategori sol sütunda kupa fotoğrafının üstünde, kalanlar sağ sütunda
    sheet.querySelector("[data-menu-col='first']").prepend(...sections.slice(0, 1));
    sheet.querySelector("[data-menu-col='rest']").append(...sections.slice(1));
    document.querySelector("[data-menu-nav] ul").append(...categories.map((c, i) => createNavLink(c, ids[i])));

    // Kategoriler sonradan eklendiği için menu.html#soguk gibi bağlantılara burada gidilir
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (err) {
    console.error("Menü yüklenemedi:", err);
    document.querySelector("[data-menu-nav]").hidden = true;
    sheet.querySelector("[data-menu-error]").hidden = false;
  }
}
