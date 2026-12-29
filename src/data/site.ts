const whatsappFallback = "923111234567";
const prices = {
  classic: "Rs 400",
  premium: "Rs 450",
  gift: "Rs 450",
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
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0311-12345678",
  social: {
    instagram: "https://www.instagram.com/gappaliciouss/",
    tiktok: "https://www.tiktok.com/@gappalicious",
    facebook: "https://www.facebook.com/profile.php?id=61597429910943",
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
      name: "Classic Choco Crunch",
      price: prices.classic,
      detail: "Crispy golgappa shells coated in milk chocolate and filled with creamy Dairy Milk-flavoured chocolate. Finished with chocolate chips, sprinkles and a syrup drizzle.",
      image: "/images/WhatsApp Image 2026-12-29 at 9.43.31 AM.jpeg",
      popular: true,
      cta: "Order classic box",
    },
    {
      id: "premium",
      name: "Coconut Dream",
      price: prices.premium,
      detail: "White chocolate coating with a light coconut filling. Topped with crushed coconut, white chips and sprinkles.",
      image: "/images/WhatsApp Image 2026-12-29 at 9.43.32 AM.jpeg",
      popular: false,
      cta: "Ask about upgrades",
    },
    {
      id: "gift",
      name: "Royal Nutty",
      price: prices.gift,
      detail: "Sweetened dark chocolate coating with a rich hazelnut spread filling. Topped with dry fruits and crunchy wafers.",
      image: "/images/WhatsApp Image 2026-12-29 at 9.43.33 AM.jpeg",
      popular: false,
      cta: "Customise a gift box",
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
  deliveryAreas: ["Across Karachi"],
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
    { value: 400, prefix: "Rs ", label: "classic box" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
