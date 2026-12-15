// PLACEHOLDERS — tarifs indicatifs, remplacés par les tarifs Boxtal négociés

export type ZoneId = "fr" | "eu" | "outre-mer" | "monde";
export type MethodKind = "relay" | "home" | "express";

export interface Zone {
  id: ZoneId;
  // included : prix TTC (TVA française) ; export : vente hors taxes (art. 262 I du CGI)
  vat: "included" | "export";
  freeFrom?: number;
  countries: string[];
}

export interface ShippingMethod {
  id: string;
  zone: ZoneId;
  kind: MethodKind;
  carrier: string;
  price: number;
  days: [number, number];
}

export const VAT_RATE = 0.2;

export const zones: Zone[] = [
  { id: "fr", vat: "included", freeFrom: 120, countries: ["FR", "MC"] },
  {
    id: "eu",
    vat: "included",
    countries: ["BE", "LU", "DE", "NL", "ES", "IT", "PT", "AT", "IE", "DK", "SE", "FI", "PL", "CZ", "SK", "SI", "HR", "HU", "RO", "BG", "GR", "CY", "MT", "EE", "LV", "LT"],
  },
  { id: "outre-mer", vat: "export", countries: ["GP", "MQ", "GF", "RE", "YT", "PM", "BL", "MF", "PF", "NC", "WF"] },
  {
    id: "monde",
    vat: "export",
    countries: ["GB", "CH", "NO", "US", "CA", "MA", "DZ", "TN", "SN", "CI", "CM", "GA", "CG", "CD", "BJ", "TG", "ML", "BF", "NE", "GN", "NG", "GH", "MG", "MU", "AE", "QA", "SA"],
  },
];

export const shippingMethods: ShippingMethod[] = [
  { id: "fr-relay", zone: "fr", kind: "relay", carrier: "Mondial Relay", price: 4.9, days: [3, 5] },
  { id: "fr-home", zone: "fr", kind: "home", carrier: "Colissimo", price: 6.9, days: [2, 3] },
  { id: "fr-express", zone: "fr", kind: "express", carrier: "Chronopost", price: 12.9, days: [1, 1] },
  { id: "eu-relay", zone: "eu", kind: "relay", carrier: "Mondial Relay", price: 7.9, days: [4, 7] },
  { id: "eu-home", zone: "eu", kind: "home", carrier: "Colissimo International", price: 12.9, days: [4, 8] },
  { id: "eu-express", zone: "eu", kind: "express", carrier: "DHL Express", price: 24.9, days: [1, 3] },
  { id: "om-home", zone: "outre-mer", kind: "home", carrier: "Colissimo Outre-mer", price: 19.9, days: [5, 10] },
  { id: "world-home", zone: "monde", kind: "home", carrier: "Colissimo International", price: 24.9, days: [7, 15] },
  { id: "world-express", zone: "monde", kind: "express", carrier: "DHL Express", price: 39.9, days: [2, 5] },
];

export const countries = zones.flatMap((z) => z.countries);
export const zoneOf = (country: string) => zones.find((z) => z.countries.includes(country)) ?? zones[0];
export const methodsFor = (country: string) => shippingMethods.filter((m) => m.zone === zoneOf(country).id);
export const methodById = (id: string) => shippingMethods.find((m) => m.id === id);
