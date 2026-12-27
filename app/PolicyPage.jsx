"use client";
import { useState } from "react";
import { Languages, MessageCircle } from "lucide-react";

export const POLICY_SLUGS = [
  "privacy-policy",
  "terms-of-service",
  "delivery-policy",
  "payment-faqs",
  "exchange-return-policy",
];

export default function PolicyPage({ slug, settings }) {
  const [lang, setLang] = useState("en");
  const isUr = lang === "ur";

  const storeName = settings?.store_name || "Nova Textile";
  const whatsapp = settings?.whatsapp || "+92 310 8289013";
  const waDigits = String(whatsapp).replace(/\D/g, "").replace(/^0/, "92");
  const email = settings?.support_email || "support@novatextile.pk";
  const hours = settings?.business_hours || "Mon–Sat, 10am–5pm";
  const freeAbove = Number(settings?.free_shipping_above ?? 5000).toLocaleString("en-US");
  const deliveryFee = Number(settings?.delivery_fee ?? 250).toLocaleString("en-US");
  const eta = settings?.delivery_eta || "3 to 7 working days";

  const contentEn = {
    "privacy-policy": {
      title: "Privacy Policy",
      subtitle: `How ${storeName} collects, uses, and protects your personal information.`,
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "1. Information We Collect",
          body: `When you place an order or create an account on ${storeName}, we collect only the details needed to process and deliver your order smoothly: your full name, mobile number, delivery address, city/province, and optional email address.`,
        },
        {
          heading: "2. How We Use Your Information",
          points: [
            "To confirm, cut, pack, and dispatch your unstitched fabrics, watches, fragrances, and accessories.",
            "To provide live order tracking updates via our Track Order page and WhatsApp/SMS notifications.",
            "To respond promptly to customer service, exchange, or sizing inquiries.",
            "To send seasonal collection drops and sale alerts only if you subscribe to our newsletter.",
          ],
        },
        {
          heading: "3. Data Protection & Sharing",
          body: `We never sell, rent, or trade your personal information to third parties. Your name, phone number, and delivery address are shared strictly with our trusted courier partners in Pakistan solely to deliver your parcel safely.`,
        },
        {
          heading: "4. Cookies & Local Storage",
          body: "We use browser storage to keep your shopping bag, wishlist, and active order tracking IDs saved between visits so you enjoy a fast, seamless shopping experience.",
        },
        {
          heading: "5. Your Rights & Contact",
          body: `You may request to update or delete your account information at any time by contacting our support team at ${email} or via WhatsApp at ${whatsapp}.`,
        },
      ],
    },
    "terms-of-service": {
      title: "Terms of Service",
      subtitle: `Please read these terms carefully before shopping with ${storeName}.`,
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "1. General Overview",
          body: `By accessing or purchasing from ${storeName}, you agree to these Terms of Service. All products listed—including unstitched menswear fabrics, luxury watches, fragrances, and cufflinks—are subject to availability.`,
        },
        {
          heading: "2. Product Descriptions & Fabric Imagery",
          body: "Stitched outfits shown in product photography are for styling reference only. Unless explicitly stated otherwise, unstitched fabric purchases include only the selected fabric length (4 m, 5 m, 6 m, or Full Thaan) without stitching or accessories. Slight shade variations may occur due to lighting and screen calibration.",
        },
        {
          heading: "3. Pricing & Currency",
          body: `All prices are listed in Pakistani Rupees (PKR). ${storeName} reserves the right to update prices, discounts, and promotional offers at any time prior to order confirmation.`,
        },
        {
          heading: "4. Order Acceptance & Verification",
          body: "Once placed, orders are accepted by our shop and assigned a unique tracking ID. For high-value orders or incomplete addresses, our team may call or WhatsApp you to verify delivery details before dispatch.",
        },
        {
          heading: "5. Limitation of Liability",
          body: "Delivery timelines may occasionally be affected by weather, public holidays, or courier delays beyond our control. Our support team will always assist in resolving any transit issue promptly.",
        },
      ],
    },
    "delivery-policy": {
      title: "Delivery Policy",
      subtitle: "Fast, reliable nationwide shipping across Pakistan.",
      updated: "Last updated: December 2026",
      highlights: [
        { label: "Standard Delivery", value: `Rs. ${deliveryFee}` },
        { label: "Free Delivery", value: `Orders above Rs. ${freeAbove}` },
        { label: "Estimated Time", value: eta },
      ],
      sections: [
        {
          heading: "1. Nationwide Coverage",
          body: `${storeName} delivers to all major cities and towns across Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, Gujranwala, and surrounding areas.`,
        },
        {
          heading: "2. Processing & Dispatch Timeline",
          body: `Once your order is accepted by ${storeName}, our team carefully inspects, cuts (for unstitched fabrics), and packs your parcel within 24–48 working hours. Standard delivery takes ${eta} (excluding Sundays and public holidays).`,
        },
        {
          heading: "3. Live Order Tracking",
          body: "Every order receives a unique Tracking ID (e.g. NT-XXXX-XXXX). You can follow every stage—Accepted by Shop, Processing, Dispatched, Out for Delivery, and Delivered—live on our Track Order page.",
        },
        {
          heading: "4. Delivery Attempts",
          body: "Our courier partner will call your provided mobile number before delivery. Please ensure your phone number and complete street address are accurate to avoid delays.",
        },
      ],
    },
    "payment-faqs": {
      title: "Payment FAQs",
      subtitle: "Clear answers about Cash on Delivery, transfers, and invoicing.",
      updated: "Last updated: December 2026",
      faqs: [
        {
          q: "What payment methods does Nova Textile accept?",
          a: `We currently offer Cash on Delivery (COD) nationwide across Pakistan${settings?.jazzcash_enabled ? " as well as direct JazzCash Transfer with 0% gateway fee" : ""}. Pay safely in cash at your doorstep when your parcel arrives.`,
        },
        {
          q: "Are there any hidden charges or extra fees on Cash on Delivery?",
          a: `No hidden charges. Orders above Rs. ${freeAbove} qualify for completely free delivery. Orders below Rs. ${freeAbove} carry a flat Rs. ${deliveryFee} nationwide shipping fee.`,
        },
        {
          q: "Do I get an invoice for my order?",
          a: "Yes! Every completed order is automatically saved in your Order History where you can view, print, or download a clean PDF receipt invoice anytime.",
        },
        {
          q: "Can I inspect my parcel before paying the rider?",
          a: "Standard courier policy in Pakistan requires payment before opening the sealed parcel. However, every order is backed by our hassle-free 7-day Exchange & Return Policy if you ever receive a damaged or incorrect item.",
        },
        {
          q: "How do I confirm a JazzCash transfer if enabled?",
          a: "Simply transfer the order total to the official Nova Textile JazzCash account shown at checkout and enter your Transaction ID (TID) from the SMS receipt so our team can verify and dispatch immediately.",
        },
      ],
    },
    "exchange-return-policy": {
      title: "Exchange & Return Policy",
      subtitle: "Shop with confidence—simple 7-day exchange and quality guarantee.",
      updated: "Last updated: December 2026",
      sections: [
        {
          heading: "1. 7-Day Exchange Window",
          body: `If you are not fully satisfied with your purchase, or if you received a damaged, defective, or wrong item, you may request an exchange or return within 7 days of delivery.`,
        },
        {
          heading: "2. Eligibility Conditions",
          points: [
            "Unstitched fabrics must be completely uncut, unwashed, unstitched, and in original folded condition with tags/packaging intact.",
            "Watches, cufflinks, and accessories must be unworn with original box and protective seals.",
            "Fragrances can only be exchanged or returned if the outer cellophane seal is unopened or the bottle arrived damaged in transit.",
          ],
        },
        {
          heading: "3. How to Request an Exchange or Return",
          body: `Message us on WhatsApp at ${whatsapp} with your Order ID and clear photos of the item. Our team (${hours}) will review and arrange pickup or return instructions within 24 hours.`,
        },
        {
          heading: "4. Refunds & Replacement Shipping",
          body: "If the item was defective, damaged, or incorrect, Nova Textile covers 100% of return and replacement shipping costs. Approved refunds are issued via bank transfer or JazzCash/EasyPaisa within 3–5 working days after inspection.",
        },
      ],
    },
  };

  const contentUr = {
    "privacy-policy": {
      title: "پرائیویسی پالیسی",
      subtitle: `${storeName} آپ کی ذاتی معلومات کو کس طرح محفوظ رکھتا اور استعمال کرتا ہے۔`,
      updated: "آخری اپڈیٹ: دسمبر 2026",
      sections: [
        {
          heading: "1. ہم کون سی معلومات حاصل کرتے ہیں",
          body: `جب آپ ${storeName} پر آرڈر کرتے ہیں یا اکاؤنٹ بناتے ہیں، تو ہم صرف وہی معلومات لیتے ہیں جو آپ کا پارسل درست پتے پر پہنچانے کے لیے ضروری ہوں: آپ کا نام، موبائل نمبر، مکمل پتہ، شہر/صوبہ، اور اختیاری ای میل۔`,
        },
        {
          heading: "2. آپ کی معلومات کا استعمال",
          points: [
            "آپ کے ان سلے کپڑوں، گھڑیوں، پرفیومز اور کف لنکس کی تصدیق، کٹنگ، پیکنگ اور ترسیل کے لیے۔",
            "Track Order پیج اور واٹس ایپ کے ذریعے لائیو آرڈر اپڈیٹس فراہم کرنے کے لیے۔",
            "کسٹمر سروس، تبدیلی (Exchange) یا کسی بھی سوال کا فوری جواب دینے کے لیے۔",
            "صرف آپ کے سبسکرائب کرنے کی صورت میں نئی کلیکشن اور سیل کی اطلاع دینے کے لیے۔",
          ],
        },
        {
          heading: "3. ڈیٹا کا تحفظ",
          body: "ہم آپ کی ذاتی معلومات کسی تیسرے فریق کو کبھی فروخت یا شیئر نہیں کرتے۔ آپ کا نام، فون نمبر اور پتہ صرف پاکستان میں ہمارے مستند کوریئر پارٹنرز کو پارسل پہنچانے کے لیے دیا جاتا ہے۔",
        },
        {
          heading: "4. کوکیز اور لوکل اسٹوریج",
          body: "ہم براؤزر اسٹوریج کا استعمال کرتے ہیں تاکہ آپ کا شاپنگ بیگ، وش لسٹ اور آرڈر ٹریکنگ آئی ڈیز محفوظ رہیں۔",
        },
        {
          heading: "5. آپ کے حقوق اور رابطہ",
          body: `آپ کسی بھی وقت اپنی معلومات اپڈیٹ یا حذف کروانے کے لیے ہمیں ای میل (${email}) یا واٹس ایپ (${whatsapp}) پر رابطہ کر سکتے ہیں۔`,
        },
      ],
    },
    "terms-of-service": {
      title: "شرائط و ضوابط",
      subtitle: `${storeName} سے خریداری سے پہلے براہِ کرم ان شرائط کا مطالعہ کریں۔`,
      updated: "آخری اپڈیٹ: دسمبر 2026",
      sections: [
        {
          heading: "1. عمومی جائزہ",
          body: `${storeName} کی ویب سائٹ استعمال کرنے یا خریداری کرنے سے آپ ان شرائط سے اتفاق کرتے ہیں۔ تمام مصنوعات (ان سلے کپڑے، گھڑیاں، خوشبوئیں اور کف لنکس) اسٹاک کی دستیابی سے مشروط ہیں۔`,
        },
        {
          heading: "2. مصنوعات کی تفصیلات اور تصاویر",
          body: "تصاویر میں دکھائے گئے سلے ہوئے سوٹ صرف اسٹائلنگ کے حوالے (Reference) کے لیے ہیں۔ ان سلے کپڑے کے آرڈر میں صرف منتخب کردہ کٹنگ (4 میٹر، 5 میٹر، 6 میٹر یا فل تھان) شامل ہوتی ہے۔ روشنی اور اسکرین کی وجہ سے رنگ میں ہلکا سا فرق ہو سکتا ہے۔",
        },
        {
          heading: "3. قیمتیں اور کرنسی",
          body: `تمام قیمتیں پاکستانی روپے (PKR) میں درج ہیں۔ ${storeName} آرڈر کی تصدیق سے پہلے قیمتوں یا سیل آفرز میں تبدیلی کا حق محفوظ رکھتا ہے۔`,
        },
        {
          heading: "4. آرڈر کی تصدیق",
          body: "آرڈر مکمل ہوتے ہی شاپ کی جانب سے قبول کر لیا جاتا ہے اور ایک منفرد ٹریکنگ آئی ڈی جاری کی جاتی ہے۔ بڑے آرڈرز یا نامکمل پتے کی صورت میں ہماری ٹیم ڈسپیچ سے پہلے کال یا واٹس ایپ پر تصدیق کر سکتی ہے۔",
        },
        {
          heading: "5. ڈلیوری کی ذمہ داری",
          body: "موسم، سرکاری تعطیلات یا کوریئر کی تاخیر کی وجہ سے بعض اوقات وقت میں معمولی فرق آ سکتا ہے، تاہم ہماری ٹیم ہر مرحلے پر آپ کی مکمل رہنمائی کرے گی۔",
        },
      ],
    },
    "delivery-policy": {
      title: "ڈلیوری پالیسی",
      subtitle: "پاکستان بھر میں تیز اور محفوظ ہوم ڈلیوری۔",
      updated: "آخری اپڈیٹ: دسمبر 2026",
      highlights: [
        { label: "معیاری ڈلیوری چارجز", value: `Rs. ${deliveryFee}` },
        { label: "مفت ڈلیوری", value: `Rs. ${freeAbove} سے زائد آرڈر پر` },
        { label: "متوقع وقت", value: "3 سے 7 ورکنگ دن" },
      ],
      sections: [
        {
          heading: "1. پورے پاکستان میں ڈلیوری",
          body: `${storeName} لاہور، کراچی، اسلام آباد، راولپنڈی، فیصل آباد، ملتان، پشاور، کوئٹہ، سیالکوٹ، گوجرانوالہ سمیت پاکستان کے تمام چھوٹے بڑے شہروں میں ڈلیوری فراہم کرتا ہے۔`,
        },
        {
          heading: "2. پروسیسنگ اور ڈسپیچ کا وقت",
          body: "آرڈر قبول ہونے کے 24 سے 48 ورکنگ گھنٹوں کے اندر آپ کا پارسل چیک، کٹ اور پیک کر کے کوریئر کے حوالے کر دیا جاتا ہے۔ معیاری ڈلیوری میں 3 سے 7 ورکنگ دن لگتے ہیں (اتوار اور سرکاری تعطیلات کے علاوہ)۔",
        },
        {
          heading: "3. لائیو آرڈر ٹریکنگ",
          body: "ہر آرڈر کو منفرد ٹریکنگ آئی ڈی دی جاتی ہے۔ آپ Track Order پیج پر ہر مرحلہ—Accepted، Processing، Dispatched، Out for Delivery اور Delivered—لائیو دیکھ سکتے ہیں۔",
        },
        {
          heading: "4. ڈلیوری کی کوشش",
          body: "کوریئر رائیڈر پارسل پہنچانے سے پہلے آپ کے دیے گئے موبائل نمبر پر کال کرے گا۔ براہِ کرم درست نمبر اور مکمل پتہ درج کریں۔",
        },
      ],
    },
    "payment-faqs": {
      title: "ادائیگی سے متعلق سوالات",
      subtitle: "کیش آن ڈلیوری (COD)، ٹرانسفر اور انوائس کے بارے میں مکمل معلومات۔",
      updated: "آخری اپڈیٹ: دسمبر 2026",
      faqs: [
        {
          q: "Nova Textile کون سے ادائیگی کے طریقے قبول کرتا ہے؟",
          a: `فی الحال پورے پاکستان میں کیش آن ڈلیوری (Cash on Delivery) کی سہولت دستیاب ہے${settings?.jazzcash_enabled ? " اور ساتھ ہی 0% فیس کے ساتھ JazzCash ٹرانسفر بھی موجود ہے" : ""}۔ پارسل موصول ہونے پر نقد ادائیگی کریں۔`,
        },
        {
          q: "کیا کیش آن ڈلیوری پر کوئی اضافی یا خفیہ چارجز ہوتے ہیں؟",
          a: `کوئی خفیہ چارجز نہیں ہیں۔ Rs. ${freeAbove} سے زائد کے آرڈر پر ڈلیوری بالکل مفت ہے۔ اس سے کم آرڈر پر صرف Rs. ${deliveryFee} فلیٹ ڈلیوری چارجز لاگو ہوتے ہیں۔`,
        },
        {
          q: "کیا مجھے آرڈر کی انوائس (رسید) ملے گی؟",
          a: "جی ہاں! ہر مکمل ہونے والا آرڈر آپ کے Order History پیج میں محفوظ ہو جاتا ہے، جہاں سے آپ کسی بھی وقت انوائس دیکھ یا PDF میں ڈاؤن لوڈ کر سکتے ہیں۔",
        },
        {
          q: "کیا میں ادائیگی سے پہلے پارسل کھول کر چیک کر سکتا ہوں؟",
          a: "پاکستان میں کوریئر کمپنیوں کے قوانین کے مطابق سیل بند پارسل کھولنے سے پہلے ادائیگی ضروری ہوتی ہے۔ تاہم اگر کوئی چیز خراب یا غلط نکلے تو ہماری 7 دن کی آسان Exchange & Return پالیسی موجود ہے۔",
        },
        {
          q: "JazzCash ٹرانسفر کی تصدیق کیسے ہوتی ہے؟",
          a: "چیک آؤٹ پر دیے گئے آفیشل JazzCash اکاؤنٹ پر رقم بھیج کر SMS سے ملنے والی Transaction ID (TID) درج کر دیں، ہماری ٹیم فوری تصدیق کر کے آرڈر ڈسپیچ کر دے گی۔",
        },
      ],
    },
    "exchange-return-policy": {
      title: "تبدیلی اور واپسی کی پالیسی",
      subtitle: "بے فکر ہو کر خریداری کریں — 7 دن کی آسان تبدیلی اور کوالٹی گارنٹی۔",
      updated: "آخری اپڈیٹ: دسمبر 2026",
      sections: [
        {
          heading: "1. 7 دن کے اندر تبدیلی یا واپسی",
          body: "اگر آپ اپنی خریداری سے مطمئن نہیں ہیں یا کوئی خراب، ناقص یا غلط پروڈکٹ موصول ہوئی ہو تو آپ ڈلیوری کے 7 دن کے اندر تبدیلی یا واپسی کی درخواست دے سکتے ہیں۔",
        },
        {
          heading: "2. تبدیلی اور واپسی کی شرائط",
          points: [
            "ان سلا کپڑا مکمل طور پر بغیر کٹا، بغیر دھلا اور اصل پیکنگ/ٹیگز کے ساتھ ہونا ضروری ہے۔",
            "گھڑیاں، کف لنکس اور دیگر اشیاء غیر استعمال شدہ اور اصل باکس و سیل کے ساتھ ہونی چاہئیں۔",
            "پرفیوم صرف اس صورت میں تبدیل یا واپس ہو سکتا ہے جب اس کی بیرونی سیل نہ کھولی گئی ہو یا بوتل راستے میں ٹوٹ گئی ہو۔",
          ],
        },
        {
          heading: "3. درخواست دینے کا طریقہ",
          body: `اپنے آرڈر نمبر اور پروڈکٹ کی واضح تصاویر کے ساتھ ہمیں واٹس ایپ (${whatsapp}) پر میسج کریں۔ ہماری ٹیم (${hours}) 24 گھنٹوں کے اندر مکمل رہنمائی کرے گی۔`,
        },
        {
          heading: "4. ریفنڈ اور شپنگ چارجز",
          body: "اگر پروڈکٹ خراب یا غلط بھیجی گئی ہو تو واپسی اور نئی ڈلیوری کے 100% چارجز Nova Textile برداشت کرے گا۔ منظوری کے بعد 3 سے 5 ورکنگ دن میں بینک یا JazzCash/EasyPaisa کے ذریعے رقم واپس کر دی جاتی ہے۔",
        },
      ],
    },
  };

  const map = isUr ? contentUr : contentEn;
  const doc = map[slug] || map["privacy-policy"];

  return (
    <section className={"wrap policyPage" + (isUr ? " isUrdu" : "")} dir={isUr ? "rtl" : "ltr"}>
      <div className="policyTopBar">
        <small className="policyUpdated">{doc.updated}</small>
        <button
          type="button"
          className="policyLangBtn"
          onClick={() => setLang((l) => (l === "en" ? "ur" : "en"))}
          aria-label={isUr ? "Switch to English" : "Translate to Urdu"}
        >
          <Languages size={16} strokeWidth={2} aria-hidden="true" />
          <span>{isUr ? "English" : "اردو میں پڑھیں"}</span>
        </button>
      </div>

      <div className="policyHead">
        <h1>{doc.title}</h1>
        <p>{doc.subtitle}</p>
      </div>

      {doc.highlights && (
        <div className="policyHighlights">
          {doc.highlights.map((h) => (
            <div key={h.label} className="policyHighlightBox">
              <small>{h.label}</small>
              <b>{h.value}</b>
            </div>
          ))}
        </div>
      )}

      {doc.sections && (
        <div className="policySections">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="policySection">
              <h2>{sec.heading}</h2>
              {sec.body && <p>{sec.body}</p>}
              {sec.points && (
                <ul>
                  {sec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {doc.faqs && (
        <div className="policyFaqs">
          {doc.faqs.map((f, idx) => (
            <details key={f.q} open={idx === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      )}

      <div className="policyHelpBar">
        <div>
          <b>{isUr ? "مزید کوئی سوال ہے؟" : "Still have a question?"}</b>
          <p>
            {isUr
              ? `ہماری ٹیم (${hours}) واٹس ایپ اور ای میل (${email}) پر دستیاب ہے۔`
              : `Our team is available ${hours} on WhatsApp and email (${email}).`}
          </p>
        </div>
        <a
          className="policyWaBtn"
          href={`https://wa.me/${waDigits}?text=${encodeURIComponent(`Salam ${storeName}! I have a question regarding ${doc.title}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>{isUr ? "واٹس ایپ سپورٹ" : "WhatsApp Support"}</span>
        </a>
      </div>
    </section>
  );
}
