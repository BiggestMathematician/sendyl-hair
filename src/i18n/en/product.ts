import type fr from "@/i18n/fr/product";
import type { Shape } from "@/i18n/shape";

const product: Shape<typeof fr> = {
  meta: { wigTitle: (name, short) => `${name} wig · ${short}` },
  category: { perruque: "Wig", soin: "Care" },
  facts: { texture: "Texture", type: "Type", lace: "Lace", density: "Density", volume: "Size" },
  color: "Colour",
  length: "Length",
  lengthValue: (inches) => `${inches}" (${Math.round(inches * 2.54)} cm)`,
  unavailable: "sold out",
  sku: (sku) => `Ref. ${sku}`,
  addToCart: (amount) => `Add to bag · ${amount}`,
  soldOut: "Back soon",
  soldOutVariant: "Sold out in this combination",
  perks: {
    shipping: (amount) => `Complimentary delivery in France from ${amount}, tracked shipping`,
    returns: "Returns within 14 days (unworn items)",
    payment: "Secure payment with Stripe, Apple Pay, Google Pay",
  },
  info: "Product information",
  specs: "Specifications",
  care: "Care advice",
  shipping: "Delivery & returns",
  shippingText: [
    "France: pick-up point 3 to 5 days, home delivery 2 to 3 days, express 24 hours. Europe, French overseas territories and international: options and lead times calculated at checkout. Dispatched within 24 working hours.",
    "Returns accepted within 14 days for unworn wigs, in their original packaging with the protective net.",
  ],
  gallery: {
    views: "Product views",
    view: (i, n) => `View ${i} of ${n}`,
    video: (name) => `${name} presentation video`,
  },
  complementary: { eyebrow: "Pairs well with", title: "Complete your ritual" },
  similar: { eyebrow: "In the same spirit", title: "You may also like" },
  reviews: {
    eyebrow: "Customer reviews",
    title: (name) => `They wear ${name}`,
    write: "Write a review",
    rating: "Your rating",
    stars: (n) => `${n} star${n > 1 ? "s" : ""}`,
    author: "First name and initial",
    reviewTitle: "Title",
    body: "Your review",
    moderation: "Reviews are verified and moderated before publication. Photo uploads will be available with the back office.",
    submit: "Submit my review",
    thanks: "Thank you! Your review will be published after moderation.",
    empty: "No reviews yet. Be the first to share your experience.",
    placeholderTitle: "Sample review",
    placeholderBody: "Reserved for a verified customer review, published from the admin.",
    placeholderAuthor: (author) => author.replace(/^Cliente/, "Customer"),
  },
  preview: { notFound: "Product not found." },
};

export default product;
