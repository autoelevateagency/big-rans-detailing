import type { Dictionary } from "./types";
import { en } from "./en";

/* UR copy placeholders — replace with final Urdu translations */
export const ur: Dictionary = {
  ...en,
  meta: {
    title: "بگ رینز ڈیٹیلنگ | بیرواں-ان-فرنس میں پریمیم موبائل کار ڈیٹیلنگ",
    description:
      "بیرواں-ان-فرنس اور آس پاس کے علاقوں میں پریمیم موبائل ڈیٹیلنگ، ہیڈلائٹ ریسٹوریشن اور پینٹ ریسٹوریشن۔ انکوائری کے لیے انسٹاگرام پر پیغام بھیجیں۔",
  },
  brand: {
    name: "بگ رینز ڈیٹیلنگ",
    shortName: "بگ رینز ڈیٹیلنگ",
    tagline: "بیرواں-ان-فرنس اور آس پاس کے علاقوں میں پریمیم موبائل ڈیٹیلنگ۔",
  },
  nav: {
    ariaLabel: "مینو",
    menuAria: "مینو",
    items: [
      { href: "#home", label: "ہوم" },
      { href: "#services", label: "سروسز" },
      { href: "#restorations", label: "ریسٹوریشنز" },
      { href: "#testimonials", label: "جائزے" },
      { href: "#contact", label: "رابطہ" },
    ],
    cta: "رابطہ کریں",
  },
  hero: {
    headline: "صرف صفائی نہیں۔ یہ ایک",
    headlineEm: "تبدیلی ہے۔",
    subcopy:
      "بیرواں-ان-فرنس اور آس پاس کے علاقوں میں پریمیم موبائل ڈیٹیلنگ، ہیڈلائٹ ریسٹوریشن اور پینٹ ریسٹوریشن۔",
    primaryCta: "اپنی ڈیٹیل بک کریں",
    secondaryCta: "سروسز دیکھیں",
    imageCaption: "سنو فوم واش جاری",
  },
  standard: {
    label: "بگ رینز کا معیار",
    heading: "ہر تفصیل توجہ کی مستحق ہے۔",
    body: "پہلی کلینسنگ سے آخری وائپ تک۔",
    imageCaptions: ["مسٹینگ مچ-ای انٹیرئیر", "BMW کیبن ڈیٹیل"],
  },
  restorations: {
    label: "تبدیلی",
    heading: "فرق",
    headingOutline: "دیکھیں۔",
    stripAria: "ریسٹوریشن شوکیس، آڑا سکرول",
    items: [
      {
        slot: "r1",
        caption: "BMW 4 Series سیرامک کوٹ",
        title: "سیرامک کوٹنگ",
        description: "BMW 4 Series سردیوں کے لیے تیار۔",
      },
      {
        slot: "r2",
        caption: "Hyundai i20 N Line سیرامک",
        title: "دی بگ ری سیٹ",
        description: "i20 N Line پر چھ ماہ کی سیرامک۔",
      },
      {
        slot: "r3",
        caption: "کارپٹ ڈیپ کلین",
        title: "انٹیرئیر ڈیپ کلین",
        description: "کارپٹ دوبارہ تازہ۔",
      },
      {
        slot: "r4",
        caption: "انٹیرئیر ویکیوم ڈیٹیل",
        title: "فنش",
        description: "ہر کونا احتیاط سے صاف۔",
      },
    ],
  },
  services: {
    label: "سروسز اور قیمتیں",
    heading: "فرق تفصیل میں ہے۔",
    intro: "واضح پیکجز کے ساتھ پریمیم موبائل کیئر۔ حتمی قیمت گاڑی کے سائز اور حالت پر منحصر ہے۔",
    items: [
      {
        id: "mobile",
        title: "پریمیم موبائل ڈیٹیلنگ",
        description: "آپ کی جگہ پر مکمل ایکسٹیرئیر اور انٹیرئیر ڈیٹیل۔",
        price: "£120",
        priceNote: "سے",
        enquireLabel: "انکوائری",
      },
      {
        id: "headlight",
        title: "ہیڈلائٹ ریسٹوریشن",
        description: "صاف اور محفوظ روشنی کے لیے ہاتھ سے بحال شدہ لینز۔",
        price: "£60",
        priceNote: "جوڑی",
        enquireLabel: "انکوائری",
      },
      {
        id: "paint",
        title: "پینٹ ریسٹوریشن",
        description: "گہرائی اور چمک بحال کرنے کے لیے درستگی اور پالش۔",
        price: "£180",
        priceNote: "سے",
        enquireLabel: "انکوائری",
      },
    ],
  },
  testimonials: {
    label: "کلائنٹ کی آوازیں",
    heading: "بھروسہ",
    headingAccent: "منتخب ڈرائیورز کا۔",
    carouselAria: "کلائنٹ ٹیسٹی مونیلز کیروسل",
    prevAria: "پچھلا جائزہ",
    nextAria: "اگلا جائزہ",
    items: [
      {
        id: "t1",
        quote:
          "میری گاڑی کی فنش بالکل شو روم جیسی لگ رہی تھی۔ شروع سے آخر تک خاموش اور پروفیشنل کام — بالکل وہی معیار جو میں چاہتا تھا۔",
        name: "جیمز ایچ۔",
        detail: "BMW 5 Series · موبائل ڈیٹیل",
      },
      {
        id: "t2",
        quote:
          "ہیڈلائٹس جو مستقل دھندلی لگتی تھیں، بالکل صاف ہو گئیں۔ محتاط کام، ایماندار مشورہ، اور پریمیم نتیجہ۔",
        name: "سارہ ایم۔",
        detail: "Audi A4 · ہیڈلائٹ ریسٹوریشن",
      },
      {
        id: "t3",
        quote:
          "پینٹ کریکشن نے وہ گہرائی واپس لائی جس کے بارے میں میں نے سوچا بھی نہیں تھا۔ وقت پر پہنچے، ڈرائیو وے صاف چھوڑا، گاڑی چمکتی ہوئی۔",
        name: "ڈینیل آر۔",
        detail: "Range Rover · پینٹ ریسٹوریشن",
      },
      {
        id: "t4",
        quote:
          "موبائل ڈیٹیلنگ بالکل صحیح انداز میں۔ انٹیرئیر اور ایکسٹیرئیر جلدی نہیں، احتیاط سے — اب صرف بگ رینز بک کروں گی۔",
        name: "ایملی ڈبلیو۔",
        detail: "Mercedes C-Class · فل ڈیٹیل",
      },
    ],
  },
  contact: {
    label: "مقام اور بکنگ",
    heading: "آپ کی اگلی ڈیٹیل یہاں سے شروع ہوتی ہے۔",
    body: "بیرواں-ان-فرنس میں پریمیم موبائل ڈیٹیلنگ چاہتے ہیں؟ اپنی گاڑی کے بارے میں بات کرنے اور انکوائری کے لیے بگ رینز ڈیٹیلنگ سے رابطہ کریں۔",
    location: "بیرواں-ان-فرنس اور آس پاس کے علاقے",
    primaryCta: "پیغام بھیجیں",
    secondaryCta: "انسٹاگرام دیکھیں",
  },
  footer: {
    ...en.footer,
    servicesHeading: "سروسز",
    findUsHeading: "ہمیں تلاش کریں",
    enquire: "ابھی انکوائری کریں",
    copyright: "© 2026 بگ رینز ڈیٹیلنگ۔ جملہ حقوق محفوظ۔",
  },
};
