# Tikuvchilik reklama banneri

Instagram **Story / Reels** uchun reklama banner (1080×1920).

## Tarkib

- `banner.png` — tayyor rasm (1080×1920, qizil-oltin, klassik-zamonaviy uslub)
- `banner.svg` — bannerning manba (vektor) fayli, tahrirlash uchun
- `convert.js` — SVG'ni PNG'ga aylantiruvchi Node skripti

## Mavzu

Tikuvchilikka qabul — tikuv ustaxonasi uchun reklama.

## Qayta yaratish (PNG'ni qaytadan generatsiya qilish)

```bash
npm install
node convert.js
```

Skript `banner.svg` faylini o'qib, `banner.png` (1080×1920) hosil qiladi.

## Moslashtirish

Matn, ranglar yoki aloqa ma'lumotlarini o'zgartirish uchun `banner.svg` faylini tahrirlang,
so'ng `node convert.js` buyrug'i bilan yangi PNG yarating.
