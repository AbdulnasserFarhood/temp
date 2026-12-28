/*
  هاد الملف انعمل من لوحة التحكم (admin.html). الأسهل تعدّل من هناك.

  id       رقم الشوت على دريبل
  img      الصورة الأصلية (بتطلع بالعرض المكبّر)
  thumb    صورة الواجهة (اختياري): رابط، أو مسار دريبل، أو img/thumbs/name.jpg
  pos      نقطة التركيز بالقص، مثلاً "30% 60%"
  zoom     تكبير الثمبنيل، مثلاً 1.3
  title    الاسم
  cat      القسم: brand | pack | motion | print | misc
  size     "m" عادي | "l" كبير | "xl" بعرض الصفحة
  featured رقم = ترتيبه بـ "مشاريع مختارة" (الأول بيطلع كبير)
  fit      "contain" = بلا قص
  hidden   true = مخفي عن الموقع بس محفوظ
  url      رابط الشوت (اختياري). null = بلا رابط (بيختفي زر دريبل)

  ترتيب السطور داخل كل قسم = ترتيب العرض على الموقع.

  ملاحظة: التصاميم الحالية تجريبية (صور SVG محلية بمجلد img/demo).
  بدّلها بتصاميمك، أو استعمل admin.html لاستيراد شغلك من دريبل.
*/
window.SHOTS = [
  /* ───── هويات وشعارات ───── */
  { id: 1, img: "img/demo/brand-1.svg", title: "Aurora — Brand Identity", cat: "brand", size: "l", featured: 1, url: null },
  { id: 2, img: "img/demo/brand-2.svg", title: "Kanz — Monogram", cat: "brand", url: null },
  { id: 3, img: "img/demo/brand-3.svg", title: "Nakheel — Visual Identity", cat: "brand", url: null },
  { id: 4, img: "img/demo/brand-4.svg", title: "Aurora — Stationery", cat: "brand", url: null },

  /* ───── تغليف ───── */
  { id: 5, img: "img/demo/pack-1.svg", title: "Qahwa — Coffee Packaging", cat: "pack", size: "l", featured: 2, url: null },
  { id: 6, img: "img/demo/pack-2.svg", title: "Mira — Juice Cartons", cat: "pack", url: null },
  { id: 7, img: "img/demo/pack-3.svg", title: "Sada — Box System", cat: "pack", url: null },

  /* ───── موشن ───── */
  { id: 8, img: "img/demo/motion-1.svg", title: "Kinetic Identity", cat: "motion", size: "l", featured: 3, url: null },
  { id: 9, img: "img/demo/motion-2.svg", title: "Play — Title Card", cat: "motion", url: null },

  /* ───── مطبوعات وسوشيال ───── */
  { id: 10, img: "img/demo/print-1.svg", title: "Type Is Art — Poster", cat: "print", size: "l", fit: "contain", url: null },
  { id: 11, img: "img/demo/print-2.svg", title: "Design Week — Banner", cat: "print", size: "xl", url: null },
  { id: 12, img: "img/demo/print-3.svg", title: "Social Campaign", cat: "print", url: null },

  /* ───── متفرقات ───── */
  { id: 13, img: "img/demo/misc-1.svg", title: "Sticker Sheet", cat: "misc", size: "l", url: null },
  { id: 14, img: "img/demo/misc-2.svg", title: "Studio Comic Panel", cat: "misc", url: null }
];
