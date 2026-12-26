# Motion Rehberi (GSAP)

Animasyon kodu yazmadan önce ilgili `gsap-*` skill'i okunur.

## Genel kurallar

- Sadece `transform` (x, y, scale, rotation) ve `opacity` animasyonu; `top/left/width/height` animasyonu yok.
- Süreler: mikro etkileşim 0.2–0.3 sn, giriş animasyonları 0.6–1.0 sn.
- Varsayılan ease: `power3.out`; tutarlılık için `gsap.defaults()` kullan.
- Birden fazla adımlı sahneler `gsap.timeline()` ile kurulur.
- Scroll animasyonları `ScrollTrigger` ile; her bölümün kendi dosyası (`js/animations/<bolum>.js`).
- Responsive ve erişilebilirlik için `gsap.matchMedia()`:

```js
const mm = gsap.matchMedia();
mm.add({
  isDesktop: "(min-width: 1024px)",
  isMobile: "(max-width: 1023px)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
}, (ctx) => {
  const { isDesktop, reduceMotion } = ctx.conditions;
  if (reduceMotion) return; // animasyon yok, içerik görünür kalır
  // isDesktop ? ağır pin/paralaks : hafif fade-up
});
```

- İçerik JS yüklenmeden de görünür olmalı (FOUC için `autoAlpha` + `.js` sınıfı yaklaşımı).
- Görsel yüklemesi bitince `ScrollTrigger.refresh()`.

## Mevcut durum (iskelet)

| Dosya | Ne yapıyor |
|---|---|
| `js/main.js` | GSAP + ScrollTrigger kaydı, `gsap.defaults`, tek `gsap.matchMedia()` (isDesktop / isMobile / reduceMotion). GSAP yüklenemezse `.js` sınıfını kaldırıp içeriği görünür yapar |
| `js/animations/hero.js` | Fotoğrafta zoom-out, `[data-hero-item]` öğeleri sırayla yukarı kayarak gelir |
| `js/animations/motion-stage.js` | "Kahveni yakından tanı" sahnesi (ayrıntı aşağıda) |
| `js/animations/reveal.js` | `[data-reveal]` öğeleri `ScrollTrigger.batch` ile bir kez belirir |
| `js/animations/marquee.js` | Yorum şeridi sonsuz döngü, hover/focus'ta yavaşlar |
| `js/ui/tabs.js` | Menü sekmelerinde kayan pill gösterge, kart stagger. Sekme değişince `ScrollTrigger.refresh()` çağrılır (panel yüksekliği değişir) |

Yeni bir ScrollTrigger eklerken `main.js` içinde sayfa sırasına göre çağır (hero → motion-stage → reveal → marquee).

## Motion sahnesi: "Kahveni yakından tanı" (`#motion-stage`)

Kullanıcının çizimine göre: ortada CoffeeClub logolu kupa, çevresinde çizgilerle kupaya bağlı malzeme baloncukları. Her seferinde bir kahve gösterilir.

- **Veri:** `js/data/coffees.js` — 5 kahve (Caramel Latte, Cappuccino, Mocha, Flat White, Fındıklı Latte). Her kahvede 3–4 malzeme (`icon`, `label`, isteğe bağlı `badge` = shot sayısı). `id` aynı zamanda kupa fotoğrafının adı.
- **Kupa:** gerçek fotoğraf (`assets/images/coffees/<id>.webp`, şeffaf arka plan). Kahve değişince eski fotoğraf solar, yenisi hafif büyüyerek gelir (crossfade), kupa küçük bir zıplama yapar. (2026-12-21: kullanıcı SVG çizim kupayı yapay buldu; kaldırıldı.)
- **Gölge:** `.ms__mug-shadow` (+ `::after`) fotoğrafın tabanının altında iki katmanlı radial gölge: tabanın değdiği yerde koyu çekirdek, dışa doğru geniş hale. Fotoğraflarda gölge yok, gölge CSS'ten gelir.
- **Küme düzeni:** kupa ve baloncuklar `.ms__cluster` içinde; baloncuk merkezleri kümeye göre `--x/--y` yüzdeleri (CSS). Çizgiler kısa tutulur (≈ 25–70 px). Kullanıcı isteği: baloncuklar kupadan uzak "uçuşmasın", bütün dursun. Kupa fotoğrafı değişince `MUG_ANCHORS` (çizgilerin kupada başladığı noktalar) fotoğrafa göre ayarlanmalı.
- **İkonlar:** `index.html` başındaki SVG sprite (`#i-espresso`, `#i-milk`, `#i-foam`, `#i-caramel`, `#i-cocoa`, `#i-chocolate`, `#i-cream`, `#i-syrup`, `#i-hazelnut`).
- **Baloncuk katmanları:** `li.bubble` (açılma/kapanma: scale + autoAlpha) → `[data-bubble-float]` (sürekli yüzme: x/y/rotation, `sine.inOut`, yoyo, `repeatRefresh`) → `[data-bubble-body]` (hover: scale 1.14, `back.out`). Katmanlar ayrı olduğu için animasyonlar çakışmaz.
- **Çizgiler:** `svg[data-ms-lines]` içinde `pathLength="1"` path'ler. `gsap.ticker` her karede kupadaki çıkış noktasından baloncuğun kenarına hafif kavisli çizgi çizer (önce okuma, sonra yazma). Ticker yalnızca bölüm görünürken çalışır. Giriş/çıkışta `strokeDashoffset` 1↔0 ile çizilir/geri çekilir.
- **Geçiş:** çıkış timeline'ı (baloncuklar küçülür, çizgiler geri çekilir, metin kayar) → kupa yüzey rengi + süsleme değişir, kupa hafif zıplar → içerik değişir → giriş timeline'ı (metin, kupa sallanması, çizgiler, baloncuklar sırayla).
- **Masaüstü (≥1024 px):** bölüm pin'lenir, her kahve için `0.85 × ekran yüksekliği` kaydırma, `snap` ile kahvelere oturur. Oklar/noktalar ilgili kaydırma konumuna gider.
- **Mobil/tablet:** pin yok. Sahne görünürken 4,5 sn'de bir otomatik döner; ok/nokta/dokunma ile durur. Otomatik dönüşte `aria-live` kapalı, elle gezinince `polite`.
- **Hareket azaltılmış / GSAP yok:** anında geçiş, yüzme/pin/otomatik dönüş yok. İlk kahve (Caramel Latte) HTML'de hazır olduğundan JS olmadan da görünür.

Dikkat: `transform` niteliği olan SVG gruplarına GSAP ile `x/y/scale` verme; GSAP o niteliği ezer.

## Planlanan animasyonlar

| Bölüm | Animasyon | Mobil |
|---|---|---|
| Hero | Başlık harf/kelime girişi, görselde hafif zoom-out | Sadece fade-up |
| Hakkımızda | Metin satırları scroll ile açılır | Aynı, daha kısa |
| Menü | Kartlar stagger ile gelir, hover'da hafif kalkma | Hover yok, stagger |
| Galeri | Yatay scroll (pin) veya paralaks | Pin yok, normal grid |
| Yorumlar | Otomatik kayan şerit | Aynı |
