# Görsel Listesi

Kaynak: **verilecek** = kullanıcı sağlayacak (`assets/images/provided/`), **üretilecek** = `nanobanana-skill` ile üretilecek (`assets/images/generated/`).

Üretim kuralları:
- Ortak stil cümlesi (bütün üretilen görsellerde aynı): *"warm natural window light, soft shadows, shallow depth of field, earthy coffee palette of espresso brown, mocha, caramel, latte and cream with a few touches of muted sage green, cozy and calm, editorial photography, subtle film grain"*
- Önce 1K ile dene, onaylanınca `--upscale` ile 2K'ya büyüt.
- Siteye koymadan önce WebP'ye çevir ve mobil için küçük bir boyut da üret.
- Logo kupaya `assets/logo/coffeeclub-logo.png` (C + CoffeeClub yazısı) referans verilerek basılır (`--input`).
- Gerçek bir markayı, logoyu veya kişiyi taklit eden görsel üretilmez.

| # | Bölüm | Açıklama | Oran | Kaynak | Durum | Dosya |
|---|---|---|---|---|---|---|
| 0 | Logo | Elle çizilen C | — | verilecek | alındı | `provided/logo-sketch.png` → `assets/logo/*` |
| 1 | Hero | Teslim tezgâhında logolu büyük kupa (sağda), solda kafenin geri kalanı, az miktarda yeşil bitki | 2.33:1 | verilecek | alındı, siteye eklendi | `provided/Gemini_Generated_Image_ee22d736cabde7ba.jpeg` → `hero/hero-{1000,1600,2400}.webp`, mobil kare kırpım (sağdaki kupalar) `hero/hero-mobile-{640,1000}.webp`, paylaşım görseli `hero/hero-og.jpg` |
| 1b | Motion sahnesi | 5 kahve için aynı logolu kupa, içinde o kahve (aşağıdaki şartlara bak) | 1:1 | verilecek | alındı (şeffaf PNG), siteye eklendi | `provided/Gemini_Generated_Image.png` → hazelnut-latte, `(1)` → flat-white, `(2)` → mocha, `(3)` → cappuccino, `(4)` → caramel-latte; hepsi aynı kare kutuyla kırpılıp `assets/images/coffees/<id>.webp` (900 px, alfa) |
| 2 | Hakkımızda | | 4:5 | | bekliyor | |
| 3 | Menü | | 1:1 | | bekliyor | |
| 4 | Galeri | | karışık | | bekliyor | |
| 5 | Mekân | | 3:2 | | bekliyor | |

## Motion sahnesi kupa fotoğrafları (kullanıcı verecek)

Not (2026-12-21): Gemini API anahtarı ücretsiz planda; görsel modellerinde kota 0 (`429 RESOURCE_EXHAUSTED`). Faturalandırma açılmadıkça `nanobanana-skill` görsel üretemez. Önceki "çok uzun süren" denemelerin sebebi de buydu.

Şartlar (5 fotoğrafın hepsinde aynı):
- Aynı krem mat seramik kupa, önünde CoffeeClub logosu (`assets/logo/coffeeclub-logo.png` referans).
- Kulp sağda, hafif yukarıdan (yaklaşık 25°) bakış, kahvenin yüzeyi görünsün.
- Kupa ortada ve tamamı kadrajda, etrafında boşluk olsun.
- **Arka plan:** şeffaf (PNG) ya da düz tek renk (açık krem). Düz renkse arka planı ben temizlerim. Masa, sahne, başka obje olmasın.
- Kare (1:1), en az 1024 px.
- Dosya adları: `caramel-latte`, `cappuccino`, `mocha`, `flat-white`, `hazelnut-latte` (`assets/images/provided/coffees/` klasörüne).

Kahveye göre içerik:
| Dosya | Kupanın içi |
|---|---|
| caramel-latte | Açık kahve süt köpüğü üstünde parlak karamel sos (zigzag) |
| cappuccino | Kalın beyaz köpük, üstünde kakao tozu |
| mocha | Tepede taşan krem şanti, üstünde çikolata sosu |
| flat-white | Koyu karamel renk kahve, ince köpükte kalp/rosetta latte art |
| hazelnut-latte | Latte, üstünde fındık kırıkları |

Örnek prompt (ilk görsel, logoyu ekleyerek):
> Photorealistic product photo of one cream matte ceramic coffee mug, handle on the right, seen from the front and slightly above so the drink inside is visible. The attached CoffeeClub logo is printed on the front of the mug, undistorted. Inside: caramel latte with a glossy caramel sauce zigzag on the foam. Soft warm studio light. Whole mug centered with empty space around it. Plain solid light cream background, no table, no props, no other text. Square 1:1.

Sonraki 4 görsel için aynı sohbette: *"Same mug, same angle, same lighting and background. Now the drink inside is …"*

## Üretim promptları

### 1 — Hero (masaüstü, 16:9)

```
python .claude/skills/nanobanana-skill/nanobanana.py \
  --input assets/logo/coffeeclub-logo.png \
  --size 16:9 --resolution 1K --no-search \
  --output assets/images/generated/hero-desktop.png \
  --prompt "Photorealistic interior of a cozy specialty coffee shop, seen from slightly above the pickup counter where drinks are handed to customers. On the RIGHT third of the frame, on a warm walnut wood counter, stands one large matte cream-colored ceramic coffee mug filled with a latte with simple latte art, gentle steam rising. The mug carries the provided logo printed cleanly in dark espresso brown and caramel: the chunky rounded letter C with a small caramel steam curl inside, and the word CoffeeClub underneath it, spelled exactly C-o-f-f-e-e-C-l-u-b. The logo faces the camera, undistorted, exactly as in the reference image. The LEFT side shows the rest of the cafe softly out of focus: wooden tables, a few chairs, an espresso machine, shelves with ceramic cups, warm pendant lights. Only a few green plants as decoration (one trailing pothos on a shelf, one small potted plant), not a jungle. Keep the upper left area calm and slightly darker so headline text can sit on it. Warm natural window light, soft shadows, shallow depth of field, earthy coffee palette of espresso brown, mocha, caramel, latte and cream with a few touches of muted sage green, cozy and calm, editorial photography, subtle film grain. No people, no other text, no other logos."
```

Mobil sürüm (9:16): aynı prompt ve `--previous-id <masaüstü Interaction ID>`, şu ek ile: *"Recompose as a vertical 9:16 frame: the logo mug in the lower half, centered, the cafe interior above it, calm space at the top for the headline."*

Interaction ID: _(üretim sonrası yazılacak)_
