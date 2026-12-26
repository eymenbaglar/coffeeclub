# Tasarım Sistemi — CoffeeClub

Kaynak: `ui-ux-pro-max` (`search.py "coffee shop cafe warm cozy espresso brown soft elegant" --design-system -p "CoffeeClub"`).
Skill'in önerdiği palet kehribar/sarı ağırlıklıydı (`#92400E` üstüne `#FEF3C7`). Kullanıcının istediği "koyu kahve + yumuşak renkler" için kahve tonlarına çekildi. Font önerisi (yumuşak, yuvarlak) korundu.

## Marka

- **Ad:** CoffeeClub
- **Logo:** Kullanıcının elle çizdiği "C" harfinden türetildi: kalın, yuvarlak bir gövde; iki ucunda çizimdeki gibi köşeli bayraklar; iç boşlukta karamel renkli kahve buharı kıvrımı. C'nin altında "CoffeeClub" yazısı yer alır: "Coffee" ana renkte, "Club" karamel. Yazı, Fredoka 600 fontundan vektöre çevrildiği için font yüklemeden her yerde aynı görünür.
  - `assets/logo/coffeeclub-logo.svg` / `-light.svg`: tam logo (C + yazı), açık ve koyu zemin için
  - `assets/logo/coffeeclub-mark.svg` / `-light.svg`: yalnızca C (favicon, küçük alanlar)
  - `assets/logo/coffeeclub-logo.png`, `coffeeclub-mark.png`: 1024 px, görsel üretimde referans
  - Kaynak çizim: `assets/images/provided/logo-sketch.png`
- **Ton:** Sıcak, samimi, rahat. Koyu kahve tonlarına eşlik eden yumuşak renkler. Süs olarak az miktarda yeşil bitki.

## Renk paleti

| Token | Değer | Kullanım |
|---|---|---|
| `--color-espresso` | `#2B1A12` | Ana metin, koyu bölümler, logo |
| `--color-mocha` | `#4A2E21` | Birincil buton, header/footer zemini |
| `--color-roast` | `#6B4430` | Buton hover, ikincil başlıklar |
| `--color-caramel` | `#C98B4F` | Vurgu, ikonlar, logodaki buhar, rozetler |
| `--color-latte` | `#D8BFA3` | İkincil buton, kart kenarları, ayraçlar |
| `--color-cream` | `#F3E9DD` | Kart/yüzey zemini, koyu zeminde metin |
| `--color-foam` | `#FBF7F2` | Sayfa zemini |
| `--color-sage` | `#7F8F6E` | Yalnızca süs (yaprak çizimleri). Metinde kullanılmaz (kontrast 3.25) |
| `--color-sage-soft` | `#DCE3D2` | Etiket/rozet zemini |

Ölçülen kontrastlar (WCAG AA ≥ 4.5): espresso/foam 15.6, mocha/foam 11.6, roast/foam 7.9, krem/espresso 13.9, espresso/karamel 5.8, espresso/latte 9.5.
Karamel zemin üzerine yalnızca espresso metin yazılır; beyaz metin yazılmaz.

## Tipografi

- **Başlık:** Fredoka (500/600): yuvarlak hatlı, logo ve oval butonlarla uyumlu
- **Gövde:** Nunito (400/600/700)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700&display=swap`
- Nunito Türkçe karakterlerin hepsini içerir. **Fredoka'da ğ, Ğ, ş, Ş, İ yok**: bu beş harf Fredoka'nın kendi parçalarından üretilen `assets/fonts/fredoka-tr-{500,600}.woff` dosyalarından gelir ("Fredoka TR", `css/base.css`). ₺ simgesi Nunito'dan gelir. Fredoka'ya başka bir kalınlık eklenirse bu ek font da o kalınlıkta üretilmeli.
- Ölçek `clamp()` ile akışkan: H1 `clamp(2.25rem, 6vw, 4.5rem)`, gövde en az 16 px.

## Şekil dili: oval, "kahve çekirdeği" yumuşaklığı

Keskin köşe kullanılmaz. Her etkileşimli öğe yuvarlak.

| Token | Değer | Kullanım |
|---|---|---|
| `--radius-pill` | `999px` | Butonlar, sekmeler (tab), filtre çipleri, input'lar |
| `--radius-lg` | `28px` | Kartlar, menü kartları, modal |
| `--radius-md` | `18px` | Görseller, küçük kartlar |
| `--radius-sm` | `12px` | Rozetler, tooltip |

- **Birincil buton:** mocha zemin + krem metin, pill, padding `14px 28px`. Hover'da roast rengine geçer ve 2 px yukarı kalkar (0.2 sn). Basılınca hafifçe `scale(.97)` olur.
- **İkincil buton:** latte kenar (1.5 px) + espresso metin, hover'da krem zemin.
- **Sekmeler (menü kategorileri):** pill şeklinde bir grup. Aktif sekme mocha, diğerleri krem. Aktif göstergesi GSAP ile sekmeler arasında kayar.
- **Gölgeler:** sıcak ve yumuşak, örn. `0 10px 30px -12px rgba(43,26,18,.25)`. Gri gölge kullanılmaz.
- **Odak:** `outline: 3px solid var(--color-caramel); outline-offset: 3px`.
- Dokunma hedefi en az 44×44 px.

## Sayfa bölümleri (taslak, onaya bağlı)

1. **Header + Hero:** logo + menü, arkada tezgâh fotoğrafı (logolu büyük kupa), slogan + "Menüyü Gör" CTA
2. Hakkımızda / hikâye
3. Menü (pill sekmeler: Kahveler, Soğuk İçecekler, Tatlılar, Kahvaltı)
4. Öne çıkan ürünler / galeri
5. Mekân ve atmosfer
6. Yorumlar
7. Konum, çalışma saatleri, iletişim (saatler gizlenmez, ui-ux-pro-max uyarısı)
8. Footer

## Menü sayfası (`menu.html`)

- Klasik basılı menü görünümü: espresso başlık bandı, krem zeminde ince latte iç çerçeveli foam "kâğıt", satırlarda ad + noktalı çizgi + fiyat.
- 1024 px ve üstü: iki sütun, ortada kat çizgisi. Altında: tek sütun ve header'ın altına yapışan pill kategori kısayolları (`js/ui/menu-nav.js`).
- Stil `css/menu.css`. İçerik `content/menu.json`'da; `js/ui/menu-list.js` onu `menu.html` içindeki `<template>`'lerle çizer. Kategori `id`'si `shortName`'den (yoksa `name`) üretilir. `price: null` → `₺—`, `soldOut: true` → fiyat yerine "Tükendi".
- Skill bu sayfa için Playfair Display SC + Karla ve kehribar palet önerdi; site bütünlüğü için mevcut font ve palet korundu.

## Kararlar

- 2026-12-26: Menü sayfası içeriği `content/menu.json`'a taşındı; Pages CMS ile yönetilecek. Ana sayfadaki sekmeli menü bilerek HTML'de bırakıldı. Bunun bedeli: menü sayfası JS gerektirir; JS yoksa veya dosya yüklenemezse açıklayıcı mesaj gösterilir.
- 2026-12-26: Ayrı menü sayfası eklendi. Header "Menü" ve hero "Menüyü Gör" bağlantıları `menu.html`'e gider; ana sayfadaki sekmeli menü bölümü özet olarak kaldı. Fiyatlar yer tutucu.
- 2026-12-21: Kahve paleti ve pill/oval şekil dili kabul edildi. Fontlar: Fredoka + Nunito.
- 2026-12-21: Site iskeleti kuruldu. Hero: 1024 px ve üstünde tam ekran fotoğraf, metin solda koyu geçiş üstünde; 1023 px ve altında fotoğraf üstte, metin altta espresso zemin üzerinde. Hero'nun altında boş motion alanı (`#motion-stage`) var. Menü/galeri/hakkımızda görselleri, adres, telefon, fiyatlar ve yorumlar şimdilik yer tutucu/örnek içerik.
- 2026-12-21: Ad **CoffeeClub** olarak düzeltildi (CafeClub değil). Çizimdeki harf G değil **C**. Logo: C ve altında CoffeeClub yazısı.
