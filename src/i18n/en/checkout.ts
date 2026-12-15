import type fr from "@/i18n/fr/checkout";
import type { Shape } from "@/i18n/shape";

const checkout: Shape<typeof fr> = {
  meta: { title: "Checkout", confirmedTitle: "Order confirmed" },
  heading: "Complete your order",
  empty: "Your bag is empty",
  discoverWigs: "Discover our wigs",
  optional: " (optional)",
  steps: { contact: "Contact details", address: "Delivery address", shipping: "Delivery method", payment: "Payment" },
  returning: { before: "Already a client? ", link: "Sign in", after: " for a faster checkout." },
  fields: {
    email: "Email address",
    phone: "Phone (delivery updates)",
    firstName: "First name",
    lastName: "Last name",
    line1: "Address",
    line2: "Flat, suite, etc.",
    postalCode: "Postcode",
    city: "Town or city",
    country: "Country",
  },
  saveAddress: "Save this address to my account",
  chooseMethod: "Choose a delivery method",
  kinds: { relay: "Relay point", home: "Home delivery", express: "Express" },
  delay: (min: number, max: number) => (max === 1 ? "Next working day" : `${min}–${max} working days`),
  free: "Free",
  exportNotice: "Export delivery: your order is billed excluding VAT. Import duties and taxes may be payable by the recipient on delivery.",
  payment: {
    before: "You will be redirected to the secure ",
    after: " payment page (card, Apple Pay, Google Pay). No payment details ever pass through our site.",
    demo: "Demo: payment is simulated, no card is required.",
  },
  terms: { before: "By placing your order, you accept our ", terms: "terms and conditions of sale", and: " and our ", privacy: "privacy policy", after: "." },
  summary: "Your order",
  pay: (amount: string) => `Pay ${amount}`,
  paying: "Processing payment…",
  simulateDecline: "Demo: simulate a declined payment",
  declined: "Payment declined by your bank. Nothing has been charged; please try again.",
  confirmation: {
    notFound: "Order not found.",
    paid: "Payment confirmed",
    thanks: (name: string) => `Thank you, ${name}`,
    before: "Your order ",
    after: (email: string) => ` is confirmed. A confirmation email has been sent to ${email}.`,
    total: "Total paid",
    shipping: "Delivery",
    paymentRef: "Payment reference",
    track: "Track my order",
    continue: "Continue shopping",
  },
};

export default checkout;
