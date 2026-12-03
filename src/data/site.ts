export const PRICE_TODO = "Rs XXX";

// TODO: Replace the fallback number before launch.
const whatsappFallback = "923000000000";
const prices = {
  classic: "Rs 350",
  premium: PRICE_TODO,
  gift: PRICE_TODO,
  bulk: "Request a quote",
};

export const site = {
  businessName: "Gappalicious",
  tagline: "Desi Crunch, Chocolaty Punch!",
  description:
    "A new twist on traditional gol gappa: crispy shells, creamy chocolate, premium almonds, cashews and pistachios.",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    whatsappFallback,
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "TODO: add WhatsApp number",
  // TODO: verify these profile URLs before launch.
  social: {
    instagram: "https://www.instagram.com/gappalicious/",
    tiktok: "https://www.tiktok.com/@gappalicious",
    facebook: "https://www.facebook.com/gappalicious",
  },
  prices,
  navigation: [
    { label: "Why Us", href: "#why-us" },
    { label: "How It's Made", href: "#how-its-made" },
    { label: "Menu & Pricing", href: "#menu" },
    { label: "Gift & Events", href: "#gifts" },
    { label: "Find Us", href: "#find-us" },
    { label: "FAQ", href: "#faq" },
  ],
  values: [
    {
      icon: "sparkles",
      title: "Unique Chocolate Fusion",
      description:
        "Crispy gol gappa shells meet creamy chocolate, almonds, cashews and pistachios.",
      number: "01",
    },
    {
      icon: "heart",
      title: "Premium Taste, Affordable Price",
      description:
        "A little luxury for your snack break, made for sharing (if you must).",
      number: "02",
    },
    {
      icon: "gift",
      title: "Attractive, Hygienic Gift Package",
      description:
        "Neatly packed, ready to gift, and guaranteed to get people talking.",
      number: "03",
    },
    {
      icon: "zap",
      title: "A New Twist on Traditional Gol Gappa",
      description:
        "All the iconic crunch, with a sweet chocolatey surprise inside.",
      number: "04",
    },
  ],
  steps: [
    {
      title: "Shell sourcing & quality check",
      description: "We choose crisp, good-quality shells for every batch.",
      icon: "search",
    },
    {
      title: "Chocolate melting & filling",
      description: "Creamy chocolate and premium toppings, added with care.",
      icon: "flame",
    },
    {
      title: "Packaging & presentation",
      description: "Packed hygienically so every box feels gift-worthy.",
      icon: "package",
    },
    {
      title: "Quick order & delivery",
      description: "Place your order on WhatsApp and get ready to crunch.",
      icon: "truck",
    },
  ],
  products: [
    {
      id: "classic",
      name: "Classic Chocolate Box",
      price: prices.classic,
      detail: "A crowd-favourite box of crispy shells and creamy chocolate.",
      image: "/images/product-1.jpg",
      popular: true,
      cta: "Order classic box",
    },
    {
      id: "premium",
      name: "Premium Upgrade",
      price: prices.premium,
      detail: "Extra dry fruit with your choice of flavour and toppings.",
      image: "/images/product-2.jpg",
      popular: false,
      cta: "Ask about upgrades",
    },
    {
      id: "gift",
      name: "Gift Box",
      price: prices.gift,
      detail: "A customised gift box in a size that suits your occasion.",
      image: "/images/product-3.jpg",
      popular: false,
      cta: "Customise a gift box",
    },
    {
      id: "bulk",
      name: "Party & Event Bulk Orders",
      price: prices.bulk,
      detail: "Make your gathering extra memorable with a batch to share.",
      image: "/images/product-4.jpg",
      popular: false,
      cta: "Request a quote",
    },
  ],
  audiences: [
    "University students & young adults",
    "Chocolate & dessert lovers",
    "Foodies seeking unique treats",
    "Families & kids",
    "Friend groups",
    "Social media food trend followers",
  ],
  deliveryAreas: ["TODO: add your delivery areas"],
  orderChannels: [
    { title: "Instagram & TikTok", detail: "Find the latest drops and updates." },
    { title: "WhatsApp orders", detail: "Message us to choose your box." },
    {
      title: "University, mall & event stalls",
      detail: "Catch us popping up around town.",
    },
    {
      title: "Home delivery",
      detail: "Delivery by rider partners in selected areas.",
    },
  ],
  faqs: [
    {
      question: "What is inside a Gappalicious gol gappa?",
      answer:
        "A crisp gol gappa shell filled with creamy chocolate and premium almonds, cashews and pistachios. Contains nuts; please tell us about allergies before ordering.",
    },
    {
      question: "How long do they stay fresh, and how should I eat them?",
      answer:
        "They are made fresh to order and taste best soon after delivery, while the shells are crisp. Keep them in their sealed package in a cool, dry place and enjoy promptly.",
    },
    {
      question: "Which areas do you deliver to?",
      answer:
        "We deliver in selected areas and also take orders around university, mall and event stalls. Message us on WhatsApp to confirm your area before placing an order.",
    },
    {
      question: "How early should I place a bulk order?",
      answer:
        "For parties and events, please get in touch ahead of time so we can confirm availability, quantities and delivery details for your date.",
    },
    {
      question: "Which payment methods do you accept?",
      answer:
        "TODO: confirm accepted payment methods with us on WhatsApp when placing your order.",
    },
    {
      question: "Can I customise my box?",
      answer:
        "Yes! Ask us about gift box sizes, extra dry fruit, flavours and toppings. Custom options depend on availability.",
    },
  ],
  testimonials: [
    {
      quote:
        "Sample review: replace with real feedback before publishing. The crunch and chocolate combo is such a fun surprise!",
      name: "Sample customer",
      detail: "Sample review — not customer feedback",
    },
    {
      quote:
        "Sample review: replace with real feedback before publishing. These disappeared from our snack table in minutes.",
      name: "Sample customer",
      detail: "Sample review — not customer feedback",
    },
    {
      quote:
        "Sample review: replace with real feedback before publishing. Such a playful little gift for dessert lovers.",
      name: "Sample customer",
      detail: "Sample review — not customer feedback",
    },
  ],
  stats: [
    { value: 100, suffix: "%", label: "fresh to order" },
    { value: 3, suffix: "", label: "premium nuts" },
    { value: 350, prefix: "Rs ", label: "classic box" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
