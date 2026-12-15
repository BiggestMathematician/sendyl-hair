import type fr from "@/i18n/fr/pages";
import type { Shape } from "@/i18n/shape";

type Section = Shape<typeof fr>["legal"]["sections"][number];

const about: Section[] = [
  {
    title: "Our vision",
    body: ["[Text to be supplied] Tell the story of SENDYL Hair here: its founder and what inspired the brand."],
  },
  {
    title: "Our commitments",
    list: [
      "Premium fibres selected for their softness, hold and natural finish.",
      "Styles that are easy to install, designed for every day as much as for special occasions.",
      "Personal guidance before and after your purchase.",
    ],
  },
  {
    title: "Choosing independence",
    body: ["SENDYL Hair sells directly through its own boutique: your data is never sold on, and every order is prepared with care."],
  },
];

const legal: Section[] = [
  {
    title: "Publisher",
    body: ["The SENDYL Hair website is published by:"],
    list: [
      "Company name: [to be completed]",
      "Legal form: société à responsabilité limitée (SARL), a French private limited company",
      "Share capital: €[to be completed]",
      "Registered office: [to be completed]",
      "Trade and Companies Register (RCS): [to be completed]",
      "SIRET number: [to be completed]",
      "EU VAT number: [to be completed]",
      "Publication director: [to be completed]",
      "Contact: [to be completed]",
    ],
  },
  {
    title: "Hosting",
    body: ["The website is hosted on a virtual private server (VPS) located in the European Union."],
    list: ["Hosting provider: [to be completed]", "Address: [to be completed]", "Contact: [to be completed]"],
  },
  {
    title: "Intellectual property",
    body: ["The SENDYL Hair® trademark, its logo and all content on this website are protected. Any reproduction without permission is prohibited."],
  },
  {
    title: "Personal data",
    body: ["How we process your personal data is set out in our privacy & cookies policy."],
  },
];

const privacy: Section[] = [
  {
    title: "Data controller",
    body: [
      "SENDYL Hair, a SARL with its registered office at [to be completed], is the controller for the processing described below.",
      "Contact for any question about your data: [to be completed]",
    ],
  },
  {
    title: "Data we collect and why",
    body: ["We only collect the data we need:"],
    list: [
      "Orders and delivery: name, contact details, delivery and billing addresses, order contents (performance of the contract).",
      "Customer account: email address, login credentials, order history, accessibility preferences (performance of the contract).",
      "Newsletter: email address, only with your consent, which you may withdraw at any time via the unsubscribe link.",
      "Customer service: messages sent through the contact form (legitimate interest).",
      "Audience measurement: anonymous visit statistics (legitimate interest).",
      "Invoicing: accounting records (legal obligation).",
    ],
  },
  {
    title: "Where your data is hosted",
    body: ["The website and your data are hosted in the European Union."],
  },
  {
    title: "Recipients",
    body: [
      "Your data is never sold or rented. It is shared only with the service providers needed to run the service, and only to the extent they require. Some of them may process data outside the European Union: such transfers are covered by an adequacy decision or by the European Commission’s standard contractual clauses.",
    ],
    list: [
      "Stripe: payment processing (card, Apple Pay, Google Pay). SENDYL Hair stores no card details.",
      "Resend: transactional emails (order confirmation and tracking, password reset).",
      "Boxtal, our logistics partner, and the carriers (Mondial Relay, Colissimo, Chronopost, DHL Express): the name, address, telephone number and email needed to ship and track your parcel.",
    ],
  },
  {
    title: "Retention periods",
    list: [
      "Orders and invoices: 10 years (accounting obligation).",
      "Customer account: [to be completed]",
      "Newsletter: until you unsubscribe.",
      "Customer service messages: [to be completed]",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "This website sets no advertising cookies or third-party trackers. Audience measurement is provided by Umami, self-hosted in the European Union, without cookies and without any data that could identify you: it therefore does not require your consent.",
      "Only the storage strictly necessary for the website to work is used on your device: your bag, your login session and your accessibility preferences. It is exempt from consent.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under the GDPR and the French Data Protection Act, you have the right to access, rectify, erase, restrict, object to and port your data, to withdraw your consent at any time and to set instructions for what happens to your data after your death.",
      "To exercise these rights, write to us at [to be completed]. We will reply within one month.",
      "If you believe your rights have not been respected, you may lodge a complaint with the CNIL, the French data protection authority (cnil.fr).",
    ],
  },
];

const terms: Section[] = [
  {
    title: "Purpose",
    body: [
      "These terms of sale govern sales of wigs and hair care products concluded on the SENDYL Hair website between [to be completed], a SARL with share capital of €[to be completed], registered with the [to be completed] Trade and Companies Register under number [to be completed], with its registered office at [to be completed] (“the Seller”), and any individual acting as a consumer (“the Customer”).",
      "Placing an order implies acceptance of these terms, in the version in force on the day of the order. Version in force as of [to be completed].",
    ],
  },
  {
    title: "Prices",
    body: [
      "Prices are shown in euros including French VAT at 20%, excluding delivery charges. Delivery charges are shown before the order is confirmed.",
      "Orders delivered to the French overseas territories and outside the European Union are invoiced excluding VAT, as exempt exports (article 262 I of the French General Tax Code): VAT is deducted from the order amount, delivery included. Any customs duties, import taxes and clearance fees are payable by the recipient.",
      "Products are invoiced at the price in force when the order is confirmed.",
    ],
  },
  {
    title: "Orders",
    body: [
      "The Customer selects the products and their variants (shade, length), checks the contents of their bag, chooses a delivery method, then confirms the order and pays. The sale is concluded once payment is confirmed; an order summary is then emailed to the Customer.",
      "Offers are valid while stocks last. Should an item become unavailable after the order, the Customer is informed and refunded without delay.",
    ],
  },
  {
    title: "Payment",
    body: [
      "Payment is due when the order is placed. It is made securely through Stripe, by card, Apple Pay or Google Pay. Payment details are processed directly by Stripe and are never stored by SENDYL Hair.",
    ],
  },
  {
    title: "Delivery",
    body: [
      "Orders are dispatched through our logistics partner, with a tracking number, to the address given by the Customer. Applicable lead times and rates are set out on the Shipping & returns page and at checkout. Risk passes to the Customer upon receipt of the products.",
      "If the delivery deadline is exceeded, the Customer may terminate the contract under the conditions set out in articles L216-6 et seq. of the French Consumer Code.",
      "Zones and carriers:",
    ],
    list: [
      "France and Monaco: Mondial Relay (pick-up point), Colissimo (home), Chronopost (express). Free delivery on orders from €120, excluding express.",
      "European Union: Mondial Relay, Colissimo International, DHL Express.",
      "French overseas territories: Colissimo Outre-mer.",
      "International: Colissimo International, DHL Express.",
    ],
  },
  {
    title: "Right of withdrawal",
    body: [
      "In accordance with article L221-18 of the French Consumer Code, the Customer has 14 days from receipt of the products to exercise their right of withdrawal, without having to give a reason.",
      "For reasons of hygiene and health protection (article L221-28, 5° of the French Consumer Code), the right of withdrawal applies only to unworn wigs returned in their original packaging with the protective film intact, and to unopened care products.",
      "The Customer gives written notice of their decision to [to be completed], then returns the products no later than 14 days after that notice. Return costs: [to be completed]",
      "The Seller refunds all sums paid, including the original delivery charges (based on the least expensive standard delivery method), no later than 14 days after being informed of the Customer’s decision, to the payment method used for the order. The refund may be withheld until the returned products have been received.",
    ],
  },
  {
    title: "Legal guarantees",
    body: [
      "The Seller is bound by the legal guarantee of conformity (articles L217-3 et seq. of the French Consumer Code) and the guarantee against hidden defects (articles 1641 et seq. of the French Civil Code).",
      "Under the guarantee of conformity, the Customer has two years from delivery of the product to take action. They may choose between repair and replacement or, failing that, obtain a price reduction or cancellation of the sale. During this period, they do not have to prove that the defect existed at the time of delivery.",
      "Under the guarantee against hidden defects, the Customer may, within two years of discovering the defect, choose between cancellation of the sale and a price reduction (article 1644 of the French Civil Code).",
    ],
  },
  {
    title: "Customer service",
    body: ["For any question or complaint: [to be completed]"],
  },
  {
    title: "Consumer mediation",
    body: [
      "In accordance with article L612-1 of the French Consumer Code, if a written complaint to the Seller has not been resolved satisfactorily, the Customer may refer the matter free of charge to the following consumer mediator: [to be completed]",
    ],
  },
  {
    title: "Personal data",
    body: ["The Customer’s data is processed in accordance with our privacy & cookies policy."],
  },
  {
    title: "Governing law",
    body: [
      "These terms are governed by French law, without depriving the Customer of the protection afforded by the mandatory provisions of the law of their country of residence. Failing an amicable settlement, any dispute shall be brought before the competent court.",
    ],
  },
];

const pages: Shape<typeof fr> = {
  about: {
    title: "The SENDYL house",
    eyebrow: "Our story",
    intro: "A brand created to elevate every look, with high standards and simplicity.",
    description: "The story and commitments of SENDYL Hair, a premium fibre wig brand.",
    metaTitle: "Our house",
    sections: about,
    cta: "Discover the collection",
  },
  faq: {
    title: "Frequently asked questions",
    eyebrow: "Help",
    description: "Installation, care, sizing, delivery, VAT and returns: every answer about SENDYL Hair wigs.",
    items: [
      {
        q: "What is premium fibre?",
        a: "A high-end synthetic fibre, soft and heat-resistant (up to 150 °C), with a finish close to natural hair.",
      },
      {
        q: "What is the difference between lace front, full lace and glueless?",
        a: "A lace front covers the front of the head for a natural hairline, a full lace covers the whole head for any style, and a glueless wig is fitted without glue thanks to its combs and elastic band.",
      },
      {
        q: "How do I choose my size?",
        a: "Our medium caps (55 cm) fit most head sizes and are adjustable. Measure your head around the hairline and the nape of your neck.",
      },
      {
        q: "How do I care for my wig?",
        a: "Detangle with a wide-tooth brush, wash every 10 to 15 wears with a gentle shampoo and leave to air-dry on a stand.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are dispatched within one working day. In France: pick-up point 3 to 5 days, home 2 to 3 days, express next day. Within the European Union, allow 1 to 8 days depending on the method chosen, and 2 to 15 days for the French overseas territories and international destinations.",
      },
      {
        q: "Do you deliver outside France?",
        a: "Yes: throughout the European Union, to the French overseas territories and to many countries (United Kingdom, Switzerland, United States, Canada, Africa, the Middle East). Delivery is free in France on orders from €120, excluding express.",
      },
      {
        q: "Do prices include VAT?",
        a: "Yes, our prices include French VAT at 20%. For the French overseas territories and destinations outside the European Union, orders are invoiced excluding VAT (export); import duties and taxes may be charged on delivery.",
      },
      {
        q: "Which payment methods do you accept?",
        a: "Card, Apple Pay and Google Pay, through Stripe’s secure platform. We never keep any card details.",
      },
      {
        q: "Can I return a wig?",
        a: "Yes, within 14 days of receipt, provided it has not been worn and is sent back in its original packaging with the protective film intact. Care products must be unopened.",
      },
    ],
  },
  shipping: {
    title: "Shipping & returns",
    eyebrow: "Help",
    description: "Zones, carriers, lead times and delivery charges, export VAT, returns and refunds at SENDYL Hair.",
    delivery: "Delivery",
    deliveryText: "Orders are prepared and dispatched within one working day through our logistics partner, with a tracking number.",
    table: { caption: "Delivery methods by zone", zone: "Zone", method: "Method", carrier: "Carrier", delay: "Lead time", rate: "Rate" },
    zones: { fr: "France & Monaco", eu: "European Union", "outre-mer": "French overseas territories", monde: "International" },
    kinds: { relay: "Pick-up point", home: "Home", express: "Express" },
    days: (min, max) => (min === max ? `${min} working day` : `${min}–${max} working days`),
    freeFrom: (amount) => `Free from ${amount}, excluding express`,
    indicative: "Rates are indicative and subject to change: the exact amount is calculated at checkout based on the delivery address.",
    countries: "Countries served",
    served: (zone, list) => `${zone}: ${list}.`,
    taxes: "Prices, VAT and customs duties",
    taxesText: [
      "Our prices include French VAT at 20%: they apply as shown in France and throughout the European Union.",
      "Orders delivered to the French overseas territories and outside the European Union are invoiced excluding VAT (export, article 262 I of the French General Tax Code): VAT is deducted at checkout, delivery included. Customs duties and import taxes may be charged to the recipient on delivery and remain their responsibility.",
    ],
    returns: "Returns",
    returnsText: [
      "You have 14 days from receipt to return an item. For hygiene reasons, wigs must be unworn and in their original packaging with the protective film intact; care products must be unopened.",
      "To start a return, write to us via the Contact page quoting your order number. Return costs: [to be completed]",
    ],
    refund: "Refunds",
    refundText: "Refunds are made to the original payment method no later than 14 days after your request, and may be withheld until the returned item has been received and inspected.",
  },
  legal: {
    title: "Legal notice",
    description: "Publisher, hosting and intellectual property of the SENDYL Hair website.",
    sections: legal,
  },
  terms: {
    title: "Terms of sale",
    intro: "Document to be reviewed by a legal professional before going live.",
    description: "Prices, orders, payment, delivery, withdrawal and guarantees: the SENDYL Hair terms of sale.",
    sections: terms,
  },
  privacy: {
    title: "Privacy & cookies",
    description: "Data collected, service providers, hosting in the European Union, cookies and your GDPR rights.",
    sections: privacy,
  },
  sitemap: {
    title: "Sitemap",
    description: "Every page, collection and product in the SENDYL Hair boutique.",
    collections: "Collections",
    products: "Products",
  },
};

export default pages;
