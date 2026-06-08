// lib/data.js — all real data from the POC pack

export const PROVIDERS = {
  "Advanced Store": {
    jpg: ["250x250","120x600","160x600","300x250","300x600","468x60","728x90","800x250","970x250","1024x768"],
    gif: ["300x50","320x50","320x75"],
  },
  "Criteo": {
    jpg: ["250x250","1024x768","768x1024","320x568","360x640","480x320","640x360","336x280","970x90"],
    gif: ["180x150","234x60","320x100"],
  },
  "Microsoft": {
    jpg: ["250x250","1024x768","768x1024","120x600","160x600","300x250","300x600","320x480","320x568","360x640","480x320","640x360","728x90","800x250","900x250","970x250","970x90","468x60","120x60","180x150","234x60","300x50","320x50","336x280"],
    gif: ["300x50","320x50","320x75"],
  },
};

export const INTEL_COUNTRIES = [
  { code: "DE", name: "Germany",         claim: "Bis zu 30% Rabatt – Sommer Sale",                     mention: "Mit Intel® Core™ i7 Prozessoren" },
  { code: "ES", name: "Spain",           claim: "Hasta 30% de descuento – Summer Sale",                 mention: "Con procesadores Intel® Core™ i7" },
  { code: "FR-1", name: "France (v1)",   claim: "Jusqu'à 30% de réduction – Soldes d'été",             mention: "Avec processeurs Intel® Core™ i7" },
  { code: "FR-2", name: "France (v2)",   claim: "Économisez jusqu'à 30% – Soldes d'été",               mention: "Avec processeurs Intel® Core™ i7" },
  { code: "IT-1", name: "Italy (v1)",    claim: "Fino al 30% di sconto – Saldi estivi",                 mention: "Con processori Intel® Core™ i7" },
  { code: "IT-2", name: "Italy (v2)",    claim: "Risparmia fino al 30% – Saldi estivi",                 mention: "Con processori Intel® Core™ i7" },
  { code: "NL", name: "Netherlands",     claim: "Tot 30% korting – Zomer Sale",                         mention: "Met Intel® Core™ i7 processors" },
  { code: "PL", name: "Poland",          claim: "Do 30% zniżki – Letnia wyprzedaż",                    mention: "Z procesorami Intel® Core™ i7" },
  { code: "UK", name: "United Kingdom",  claim: "Up to 30% off – Summer Sale",                          mention: "With Intel® Core™ i7 Processors" },
];

export const MS_COUNTRIES = [
  { code: "DE", name: "Germany",        claim: "Bis zu 25% Rabatt – Wahnsinns-Deals",          wep: "Windows ist schneller, leistungsstärker und sicherer als je zuvor." },
  { code: "ES", name: "Spain",          claim: "Hasta 25% de descuento – Deals increíbles",    wep: "Windows es más rápido, potente y seguro que nunca." },
  { code: "FR", name: "France",         claim: "Jusqu'à 25% de réduction – Offres folles",     wep: "Windows est plus rapide, puissant et sécurisé que jamais." },
  { code: "IT", name: "Italy",          claim: "Fino al 25% di sconto – Offerte pazzesche",    wep: "Windows è più veloce, potente e sicuro che mai." },
  { code: "NL", name: "Netherlands",    claim: "Tot 25% korting – Krankzinnige deals",          wep: "Windows is sneller, krachtiger en veiliger dan ooit." },
  { code: "PL", name: "Poland",         claim: "Do 25% zniżki – Niesamowite oferty",           wep: "Windows jest szybszy, mocniejszy i bezpieczniejszy niż kiedykolwiek." },
  { code: "UK", name: "United Kingdom", claim: "Up to 25% off – Incredible Deals",             wep: "Windows is faster, more powerful and secure than ever." },
];

export const SCREENSAVER_RATIOS = [
  { label: "16:9",       ratio: 16/9,  file: "WIN26-C2-Screen-Windows11-Taskbar-16x9.png" },
  { label: "16:10",      ratio: 16/10, file: "WIN26-C2-Screen-Windows11-Taskbar-16x10.png" },
  { label: "2:3",        ratio: 2/3,   file: "WIN26-C2-Screen-Windows11-Taskbar-2x3.png" },
  { label: "3:2",        ratio: 3/2,   file: "WIN26-C2-Screen-Windows11-Taskbar-3x2.png" },
  { label: "3:2 Tablet", ratio: 3/2,   file: "WIN26-C2-Screen-Windows11-Taskbar-3x2-Tablet.png" },
  { label: "UltraWide",  ratio: 21/9,  file: "WIN26-C2-Screen-Windows11-Taskbar-UltraWide.png" },
];

export const INTEL_PROPORTION_RULES = {
  description: "Intel badge height must be 60-75% of the Acer logo height",
  minRatio: 0.60,
  maxRatio: 0.75,
  source: "PROPORTIONS.xlsx",
};

export const STEPS = [
  { id: 1, label: "Upload PSD",    icon: "↑" },
  { id: 2, label: "Crop Formats",  icon: "⊞" },
  { id: 3, label: "Country Copy",  icon: "🌍" },
  { id: 4, label: "Compliance",    icon: "✓" },
  { id: 5, label: "Export",        icon: "↓" },
];
