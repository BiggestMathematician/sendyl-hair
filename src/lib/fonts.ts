import { Atkinson_Hyperlegible, Cormorant_Garamond, Jost } from "next/font/google";

export const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" });
export const body = Jost({ variable: "--font-body", subsets: ["latin"], display: "swap" });
export const legible = Atkinson_Hyperlegible({ variable: "--font-legible", subsets: ["latin"], weight: ["400", "700"], preload: false, display: "swap" });

export const fontVariables = `${display.variable} ${body.variable} ${legible.variable}`;
