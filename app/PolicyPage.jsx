"use client";
import { ShieldCheck, FileText, Truck, CreditCard, RefreshCw, MessageCircle } from "lucide-react";

export const POLICY_SLUGS = [
  "privacy-policy",
  "terms-of-service",
  "delivery-policy",
  "payment-faqs",
  "exchange-return-policy",
];

const POLICY_TABS = [
  { slug: "privacy-policy", label: "Privacy Policy", icon: ShieldCheck },
  { slug: "terms-of-service", label: "Terms of Service", icon: FileText },
  { slug: "delivery-policy", label: "Delivery Policy", icon: Truck },
  { slug: "payment-faqs", label: "Payment FAQs", icon: CreditCard },
  { slug: "exchange-return-policy", label: "Exchange & Return", icon: RefreshCw },
];

export default function PolicyPage({ slug, settings, onNavigate }) {
  const storeName = settings?.store_name || "Nova Textile";
  const whatsapp = settings?.whatsapp || "+92 310 8289013";
  const waDigits = String(whatsapp).replace(/\D/g, "").replace(/^0/, "92");
  const email = settings?.support_email || "support@novatextile.pk";
  const hours = settings?.business_hours || "Mon–Sat, 10am–5pm";
  const freeAbove = Number(settings?.free_shipping_above ?? 5000).toLocaleString("en-US");
  const deliveryFee = Number(settings?.delivery_fee ?? 250).toLocaleString("en-US");
  const eta = settings?.delivery_eta || "3 to 7 working days";

  const contentMap = {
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

  const doc = contentMap[slug] || contentMap["privacy-policy"];

  return (
    <section className="wrap policyPage">
      <div className="policyTabs" role="tablist" aria-label="Customer Service Policies">
        {POLICY_TABS.map(({ slug: s, label, icon: TabIcon }) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={s === slug}
            className={s === slug ? "active" : ""}
            onClick={() => onNavigate(s)}
          >
            <TabIcon size={15} strokeWidth={2} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="policyCard">
        <div className="policyHead">
          <small>{doc.updated}</small>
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
            <b>Still have a question?</b>
            <p>Our team is available {hours} on WhatsApp and email ({email}).</p>
          </div>
          <a
            className="policyWaBtn"
            href={`https://wa.me/${waDigits}?text=${encodeURIComponent(`Salam ${storeName}! I have a question regarding ${doc.title}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>WhatsApp Support</span>
          </a>
        </div>
      </div>
    </section>
  );
}
