# CafeMotion — Kafe Web Sitesi

Bir kafe için animasyonlu, mobil uyumlu tanıtım sitesi. Arayüz Türkçe.

## Skill kullanımı (zorunlu)

| İş | Skill | Ne zaman |
|---|---|---|
| Tasarım sistemi, renk, tipografi, layout, UX kontrolü | `ui-ux-pro-max` | Her yeni sayfa/bölüm tasarımından ve her restyle'dan önce |
| Tüm animasyon ve motion | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-performance`, `gsap-frameworks` | Animasyon kodu yazmadan önce ilgili skill'i oku |
| Yapay zekâ ile görsel üretme / düzenleme | `nanobanana-skill` | Yalnızca `docs/IMAGES.md` içinde "üretilecek" diye işaretli görseller için |

- Tasarım kararları `docs/DESIGN.md` dosyasına yazılır; ui-ux-pro-max çıktısı oraya kaydedilir.
- Animasyon kuralları `docs/MOTION.md` dosyasındadır.
- Görsel listesi ve kaynakları `docs/IMAGES.md` dosyasındadır. Kullanıcının verdiği görseller asla AI ile değiştirilmez.

## Teknoloji

- Vanilla HTML + CSS + JavaScript (ES modules), build aracı gerekmez. Framework eklenmeden önce kullanıcıya sorulur.
- GSAP 3 + ScrollTrigger (CDN veya `npm i gsap`). GSAP ve tüm eklentileri ücretsizdir.
- Görseller: WebP/AVIF, `srcset` + `sizes`, `loading="lazy"` (hero hariç).

## Klasör yapısı

```
index.html  # ana sayfa
menu.html   # ayrı menü sayfası (stili css/menu.css); ürünler content/menu.json'dan çizilir
.pages.yml  # Pages CMS panelinin form tarifi; menu.json alanlarıyla birebir eşleşmeli
content/    # menu.json: menü sayfasının tek veri kaynağı (Pages CMS ile düzenlenecek)
css/        # tokens.css (tasarım değişkenleri), base.css, components.css, sections.css
js/         # main.js (giriş + gsap.matchMedia), ui/*.js (nav, tabs, menu-list), animations/*.js (bölüm başına bir dosya), data/*.js (içerik verisi)
assets/
  images/provided/   # kullanıcının verdiği görseller (dokunulmaz)
  images/generated/  # nanobanana ile üretilenler
  fonts/             # Fredoka TR: Fredoka'da olmayan ğ Ğ ş Ş İ
  icons/             # SVG ikonlar (emoji ikon olarak kullanılmaz)
docs/       # DESIGN.md, MOTION.md, IMAGES.md
```

## Responsive kuralları

- Mobile-first CSS. Kırılım noktaları: 480, 768, 1024, 1280 px.
- 375 px genişlikte yatay kaydırma olmamalı; dokunma hedefleri en az 44×44 px.
- Akışkan tipografi için `clamp()`; gövde metni mobilde en az 16 px.
- `100vh` yerine `100svh`/`100dvh`.
- Ağır animasyonlar `gsap.matchMedia()` ile masaüstü/mobil için ayrı kurulur; mobilde pin ve paralaks hafifletilir.
- `prefers-reduced-motion: reduce` durumunda animasyonlar kapatılır veya sadeleştirilir.

## Yerel önizleme

`.claude/launch.json` içindeki `coffeeclub` sunucusu: `python -m http.server 5500` → http://localhost:5500 (ES modülleri `file://` ile çalışmaz).

## Kontrol listesi (her bölüm bittiğinde)

1. 375, 768, 1440 px genişliklerde tarayıcıda bak.
2. Konsolda hata yok.
3. Kontrast WCAG AA, görsellerde `alt` metni var.
4. Lighthouse performans ve erişilebilirlik ≥ 90 hedefi.
