import type fr from "@/i18n/fr/home";
import type { Shape } from "@/i18n/shape";

const home: Shape<typeof fr> = {
  hero: {
    eyebrow: "Premium fibre wigs",
    title: "Allure, ",
    titleEm: "without compromise",
    text: "Natural textures, a flawless fall and an effortless install. Find the wig that feels like you.",
    wigs: "Discover the wigs",
    new: "New in",
  },
  newArrivals: { eyebrow: "Just arrived", title: "New in" },
  bestSellers: { eyebrow: "Most loved", title: "Best sellers" },
  signature: {
    eyebrow: "Our essentials",
    titleEm: "the signature",
    discover: (name) => `Discover ${name}`,
  },
  collections: { eyebrow: "Collections", title: "Choose your texture", cta: "All wigs" },
  universe: {
    eyebrow: "The world of SENDYL",
    title: "Hair that feels like you, ",
    titleEm: "every day",
    text: "SENDYL Hair selects premium fibres with a natural finish, designed for softness, movement and an effortless install. Every style is chosen to elevate your look, without constraint.",
    cta: "Our story",
  },
  care: { eyebrow: "Care & accessories", title: "The SENDYL ritual", cta: "All care", bundle: "The complete ritual" },
  reviews: {
    eyebrow: "In their words",
    title: "Customer reviews",
    empty: "The first verified reviews will appear here.",
    sampleTitle: "Sample review",
    sampleBody: "Reserved for a verified customer review, published from the admin.",
  },
  reassurance: {
    label: "Our commitments",
    items: [
      { title: "Premium fibre", text: "Soft, natural-looking and heat-resistant." },
      { title: "Careful shipping", text: "Tracked parcel, protective packaging." },
      { title: "14-day returns", text: "Unworn wig, in its original packaging." },
      { title: "Secure payment", text: "Stripe, card, Apple Pay and Google Pay." },
    ],
  },
  newsletter: {
    eyebrow: "The SENDYL circle",
    title: "10% off your first order",
    text: "Sign up for early access to new arrivals and expert care advice.",
  },
  brand: {
    wordmark: "SENDYL Hair",
    mark: "SENDYL Hair illustration: a woman’s face with windswept hair",
    tagline: "100% Premium Fiber Hair",
  },
  contact: {
    meta: { title: "Contact", description: "A question about a wig, an order or hair care? Write to SENDYL Hair." },
    eyebrow: "Contact",
    title: "Write to us",
    intro: "A question about a style, an order or hair care? We reply within one working day.",
    other: "Other ways to reach us",
    email: "Email: ",
    emailTodo: "[address to be provided]",
    social: "Instagram and TikTok: ",
    socialTodo: "[accounts to be provided]",
  },
  layout: {
    breadcrumbs: { label: "Breadcrumb", home: "Home" },
    search: {
      title: "Search for a product",
      label: "Search",
      placeholder: "Body wave, 26 inch, honey…",
      count: (n) => `${n} result${n === 1 ? "" : "s"}`,
      none: (q) => `No results for “${q}”.`,
    },
    contactForm: {
      name: "Full name",
      email: "Email address",
      order: "Order number",
      optional: "Optional",
      message: "Message",
      submit: "Send",
      sent: "Thank you, your message has been sent. We’ll be in touch very soon.",
    },
  },
};

export default home;
