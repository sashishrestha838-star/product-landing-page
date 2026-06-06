export type ProductOption = {
  id: "single" | "combo";
  label: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
  badge: string;
};

export const product = {
  brandName: "Ever Glow",
  name: "Ever Glow Anti Wrinkle Cream",
  headline: "Reveal Younger-Looking, Radiant Skin",
  subheadline: "A lightweight anti wrinkle cream for smoother, firmer, deeply hydrated skin.",
  description:
    "Turn back the visible signs of aging and rediscover your natural glow with Ever Glow Anti Wrinkle Cream. Specially formulated to help reduce the appearance of fine lines, wrinkles, and age spots, this advanced skincare solution deeply nourishes and hydrates your skin for a smoother, firmer, and more youthful complexion.",
  shortDescription:
    "Reduce visible fine lines, restore moisture, and enjoy a soft, healthy glow with a fast-absorbing daily skincare cream.",
  currency: "NPR",
  regularPrice: 2500,
  deliveryFee: 0,
  images: [
    { src: "/images/ever-glow-hero.png", alt: "Ever Glow cream jar with flower" },
    { src: "/images/ever-glow-jar.png", alt: "Luxury Ever Glow cream jar" },
    { src: "/images/ever-glow-application.png", alt: "Woman applying Ever Glow cream" },
    { src: "/images/ever-glow-holding.png", alt: "Woman holding Ever Glow cream" }
  ],
  options: [
    {
      id: "single",
      label: "1 Piece",
      quantity: 1,
      pricePerPiece: 1499,
      totalPrice: 1499,
      badge: "Best starter"
    },
    {
      id: "combo",
      label: "2 Piece Combo",
      quantity: 2,
      pricePerPiece: 1499.5,
      totalPrice: 2999,
      badge: "Best value"
    }
  ] satisfies ProductOption[],
  benefits: [
    "Reduces Fine Lines & Wrinkles",
    "Improves Skin Firmness",
    "Deeply Hydrates Skin",
    "Restores Youthful Glow",
    "Smooths Skin Texture",
    "Nourishes & Revitalizes",
    "Fast-Absorbing Formula",
    "Suitable for Daily Use",
    "Non-Greasy & Lightweight",
    "Works on All Skin Types"
  ],
  testimonials: [
    {
      title: "My skin looks younger!",
      quote:
        "I've been using Ever Glow for a few weeks, and my skin feels smoother and more hydrated. The fine lines around my eyes are less noticeable, and I love the healthy glow.",
      name: "Priya S.",
      location: "Kathmandu"
    },
    {
      title: "Great results at a great price.",
      quote:
        "The cream absorbs quickly and doesn't feel greasy. My skin looks firmer and healthier, and the combo offer is excellent value.",
      name: "Anita R.",
      location: "Lalitpur"
    },
    {
      title: "Perfect for daily use.",
      quote:
        "Ever Glow has become part of my daily routine. My skin feels softer, more moisturized, and noticeably refreshed.",
      name: "Sunita M.",
      location: "Bhaktapur"
    }
  ],
  faqs: [
    {
      question: "How does Ever Glow Anti Wrinkle Cream work?",
      answer:
        "Ever Glow helps hydrate and nourish the skin while reducing the appearance of fine lines and wrinkles, leaving your skin looking smoother and more youthful."
    },
    {
      question: "How long does it take to see results?",
      answer:
        "Results may vary from person to person. Many users notice improved hydration and smoother skin within a few weeks of consistent use."
    },
    {
      question: "Is Ever Glow suitable for all skin types?",
      answer: "Yes, Ever Glow is formulated to be suitable for most skin types, including dry, normal, and combination skin."
    },
    {
      question: "How do I use the cream?",
      answer:
        "Apply a small amount to clean, dry skin and gently massage until fully absorbed. For best results, use daily as part of your skincare routine."
    },
    {
      question: "Can I use Ever Glow under makeup?",
      answer: "Yes. The lightweight, non-greasy formula absorbs quickly and can be used before applying makeup."
    },
    {
      question: "Are there any side effects?",
      answer:
        "Ever Glow is designed for regular skincare use. If you have sensitive skin, perform a patch test before full application and discontinue use if irritation occurs."
    },
    {
      question: "Do you offer Cash on Delivery?",
      answer: "Yes, we offer Cash on Delivery for your convenience. Simply place your order and pay when you receive your package."
    }
  ],
  trust: ["Cash on Delivery", "Free delivery", "Fast delivery", "Customer support", "Easy order process"]
};

export function formatMoney(amount: number) {
  return `${product.currency} ${amount.toLocaleString("en-NP", { maximumFractionDigits: 2 })}`;
}

export function getOptionById(id?: string | null) {
  return product.options.find((option) => option.id === id) ?? product.options[0];
}
