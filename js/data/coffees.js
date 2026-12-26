// Motion sahnesindeki kahveler ve içerikleri.
// icon: index.html içindeki SVG sembolünün id'si (#i-…)
// id: kupa fotoğrafının adı (assets/images/coffees/<id>.webp)
export const COFFEES = [
  {
    id: "caramel-latte",
    name: "Caramel Latte",
    desc: "Çift shot espresso, buharda ısıtılmış süt ve tatlı karamel sosun yumuşak buluşması.",
    meta: "Sıcak · 350 ml",
    ingredients: [
      { icon: "i-espresso", label: "Espresso", badge: "2 shot" },
      { icon: "i-milk", label: "Süt" },
      { icon: "i-caramel", label: "Karamel sos" },
      { icon: "i-foam", label: "Süt köpüğü" },
    ],
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    desc: "Tek shot espresso, eşit oranda süt ve kalın, kadifemsi bir köpük; üstüne bir tutam kakao.",
    meta: "Sıcak · 250 ml",
    ingredients: [
      { icon: "i-espresso", label: "Espresso", badge: "1 shot" },
      { icon: "i-milk", label: "Süt" },
      { icon: "i-foam", label: "Yoğun köpük" },
      { icon: "i-cocoa", label: "Kakao" },
    ],
  },
  {
    id: "mocha",
    name: "Mocha",
    desc: "Bitter çikolata sosuyla buluşan espresso ve süt; tepesinde bol krem şanti.",
    meta: "Sıcak · 350 ml",
    ingredients: [
      { icon: "i-espresso", label: "Espresso", badge: "2 shot" },
      { icon: "i-chocolate", label: "Çikolata sosu" },
      { icon: "i-milk", label: "Süt" },
      { icon: "i-cream", label: "Krem şanti" },
    ],
  },
  {
    id: "flat-white",
    name: "Flat White",
    desc: "Yoğun ristretto shot'lar ve ince mikro köpüklü süt. Az süt, bol kahve tadı.",
    meta: "Sıcak · 200 ml",
    ingredients: [
      { icon: "i-espresso", label: "Ristretto", badge: "2 shot" },
      { icon: "i-milk", label: "Süt" },
      { icon: "i-foam", label: "Mikro köpük" },
    ],
  },
  {
    id: "hazelnut-latte",
    name: "Fındıklı Latte",
    desc: "Espresso ve sütün üzerine fındık şurubu; çıtır fındık kırıklarıyla tamamlanır.",
    meta: "Sıcak · 350 ml",
    ingredients: [
      { icon: "i-espresso", label: "Espresso", badge: "1 shot" },
      { icon: "i-milk", label: "Süt" },
      { icon: "i-syrup", label: "Fındık şurubu" },
      { icon: "i-hazelnut", label: "Fındık kırığı" },
    ],
  },
];
