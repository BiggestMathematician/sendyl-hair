import type fr from "@/i18n/fr/emails";
import type { Shape } from "@/i18n/shape";

const emails: Shape<typeof fr> = {
  welcome: { subject: "Welcome to SENDYL Hair", body: (name) => `Hello ${name}, your account has been created.` },
  reset: { subject: "Reset your password", body: (link) => `Reset link: ${link}` },
  paid: { subject: (n) => `Payment confirmed — ${n}`, body: (amount, ref) => `Payment of ${amount} received (ref. ${ref}).` },
  confirmed: { subject: (n) => `Order confirmation ${n}`, body: (count) => `Thank you for your order of ${count} item${count > 1 ? "s" : ""}.` },
  preparing: { subject: (n) => `Order ${n} is being prepared`, body: "Your order is being prepared in our workshop." },
  shipped: { subject: (n) => `Order ${n} has shipped`, body: (carrier, tracking) => `Your parcel is on its way with ${carrier}. Tracking: ${tracking}.` },
  delivered: { subject: (n) => `Order ${n} delivered`, body: "Your parcel has been delivered. We hope you love your wig!" },
  refunded: { subject: (n) => `Refund for order ${n}`, body: (amount) => `A refund of ${amount} has been issued via Stripe.` },
  newsletter: { subject: "Welcome to the SENDYL circle", body: "Your welcome code: BIENVENUE10" },
  tracking: { pickedUp: "Parcel picked up", delivered: "Parcel delivered" },
  errors: {
    exists: "An account already exists with this email address.",
    credentials: "Incorrect email or password.",
    expired: "This link is no longer valid.",
  },
};

export default emails;
