'use strict';

/* ===========================
   PRODUKT-DATEN
   In production: product data would be fetched from an API
   endpoint, cached via Service Worker and/or CDN (e.g. Redis +
   Varnish in front of the product service), with ETag-based
   conditional requests to minimise payload on repeat visits.
   =========================== */
const PRODUCTS = [
  // ── FAHRRÄDER ───────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Marlin 7 29"',
    brand: 'Trek',
    brandKey: 'trek',
    category: 'fahrraeder',
    categoryLabel: 'Mountainbike',
    price: 849.99,
    badge: 'Neu',
    badgeClass: 'neu',
    frameColor: '#e63012',
    wheelColor: '#1a1a2e',
    type: 'mtb',
  },
  {
    id: 2,
    name: 'Allez Sport',
    brand: 'Specialized',
    brandKey: 'specialized',
    category: 'fahrraeder',
    categoryLabel: 'Rennrad',
    price: 999.99,
    badge: 'Bestseller',
    badgeClass: 'bestseller',
    frameColor: '#1a1a2e',
    wheelColor: '#374151',
    type: 'road',
  },
  {
    id: 3,
    name: 'Commuter 7',
    brand: 'Canyon',
    brandKey: 'canyon',
    category: 'fahrraeder',
    categoryLabel: 'Cityrad',
    price: 749.99,
    badge: null,
    badgeClass: null,
    frameColor: '#4f46e5',
    wheelColor: '#1a1a2e',
    type: 'city',
  },
  {
    id: 4,
    name: 'Reaction C:62 Pro',
    brand: 'Cube',
    brandKey: 'cube',
    category: 'fahrraeder',
    categoryLabel: 'Mountainbike',
    price: 999.99,
    originalPrice: 1299.99,
    badge: 'Sale',
    badgeClass: 'sale',
    frameColor: '#6b7280',
    wheelColor: '#1a1a2e',
    type: 'mtb',
  },
  {
    id: 5,
    name: 'Domane AL 2',
    brand: 'Trek',
    brandKey: 'trek',
    category: 'fahrraeder',
    categoryLabel: 'Endurance Rennrad',
    price: 699.99,
    badge: 'Neu',
    badgeClass: 'neu',
    frameColor: '#e63012',
    wheelColor: '#374151',
    type: 'road',
  },
  {
    id: 6,
    name: 'Endurace CF SL 7',
    brand: 'Canyon',
    brandKey: 'canyon',
    category: 'fahrraeder',
    categoryLabel: 'Rennrad',
    price: 2299.99,
    badge: 'Hot Deal',
    badgeClass: 'hot',
    frameColor: '#dc2626',
    wheelColor: '#111827',
    type: 'road',
  },

  // ── E-BIKES ─────────────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Turbo Vado SL 5.0',
    brand: 'Specialized',
    brandKey: 'specialized',
    category: 'ebikes',
    categoryLabel: 'E-Citybike',
    price: 3499.99,
    badge: 'Hot Deal',
    badgeClass: 'hot',
    frameColor: '#1d4ed8',
    wheelColor: '#1a1a2e',
    type: 'ebike',
  },
  {
    id: 8,
    name: 'Touring Hybrid 400',
    brand: 'Cube',
    brandKey: 'cube',
    category: 'ebikes',
    categoryLabel: 'E-Touringbike',
    price: 1899.99,
    badge: 'Neu',
    badgeClass: 'neu',
    frameColor: '#065f46',
    wheelColor: '#1a1a2e',
    type: 'ebike',
  },
  {
    id: 9,
    name: 'Powerfly 5',
    brand: 'Trek',
    brandKey: 'trek',
    category: 'ebikes',
    categoryLabel: 'E-Mountainbike',
    price: 3999.99,
    badge: 'Limitiert',
    badgeClass: 'limitiert',
    frameColor: '#e63012',
    wheelColor: '#1a1a2e',
    type: 'ebike',
  },

  // ── ZUBEHÖR ──────────────────────────────────────────────────────────────────
  {
    id: 10,
    name: 'XT M8100 Schaltwerk',
    brand: 'Shimano',
    brandKey: 'shimano',
    category: 'zubehoer',
    categoryLabel: 'Schaltwerk',
    price: 89.99,
    badge: null,
    badgeClass: null,
    frameColor: '#374151',
    wheelColor: '#6b7280',
    type: 'accessory',
  },
  {
    id: 11,
    name: 'Granit XPlus 540',
    brand: 'Abus',
    brandKey: 'abus',
    category: 'zubehoer',
    categoryLabel: 'Kettenschloss',
    price: 89.99,
    badge: 'Bestseller',
    badgeClass: 'bestseller',
    frameColor: '#1a1a2e',
    wheelColor: '#f5a623',
    type: 'accessory',
  },
  {
    id: 12,
    name: 'Lezyne Mega Drive 1800',
    brand: 'Lezyne',
    brandKey: 'lezyne',
    category: 'zubehoer',
    categoryLabel: 'Fahrradlicht',
    price: 69.99,
    originalPrice: 89.99,
    badge: 'Sale',
    badgeClass: 'sale',
    frameColor: '#f5a623',
    wheelColor: '#1a1a2e',
    type: 'accessory',
  },

  // ── HELME ────────────────────────────────────────────────────────────────────
  {
    id: 13,
    name: 'Super Air R MIPS',
    brand: 'Bell',
    brandKey: 'bell',
    category: 'helme',
    categoryLabel: 'MTB-Helm',
    price: 179.99,
    badge: 'Neu',
    badgeClass: 'neu',
    frameColor: '#e63012',
    wheelColor: '#ffffff',
    type: 'helmet',
  },
  {
    id: 14,
    name: 'Airbreaker',
    brand: 'Specialized',
    brandKey: 'specialized',
    category: 'helme',
    categoryLabel: 'Rennradhelm',
    price: 249.99,
    badge: 'Bestseller',
    badgeClass: 'bestseller',
    frameColor: '#1a1a2e',
    wheelColor: '#e5e7eb',
    type: 'helmet',
  },

  // ── BEKLEIDUNG ───────────────────────────────────────────────────────────────
  {
    id: 15,
    name: 'Team Replica Trikot',
    brand: 'Cube',
    brandKey: 'cube',
    category: 'bekleidung',
    categoryLabel: 'Fahrradtrikot',
    price: 59.99,
    originalPrice: 79.99,
    badge: 'Sale',
    badgeClass: 'sale',
    frameColor: '#1a1a2e',
    wheelColor: '#e63012',
    type: 'apparel',
  },
  {
    id: 16,
    name: 'S-Works Bib Short',
    brand: 'Specialized',
    brandKey: 'specialized',
    category: 'bekleidung',
    categoryLabel: 'Radhose',
    price: 219.99,
    badge: 'Hot Deal',
    badgeClass: 'hot',
    frameColor: '#000000',
    wheelColor: '#e63012',
    type: 'apparel',
  },
];

/* ===========================
   SVG PRODUCT ILLUSTRATIONS
   Inline SVGs avoid extra HTTP requests; in production these
   would be replaced by <img loading="lazy" srcset="…" sizes="…">
   pointing to CDN-hosted WebP images for ~70% bandwidth savings.
   =========================== */
function createProductSVG(product) {
  const { frameColor: fc, wheelColor: wc, type } = product;

  switch (type) {
    case 'road':
      return createRoadBikeSVG(fc, wc);
    case 'mtb':
      return createMTBSVG(fc, wc);
    case 'ebike':
      return createEBikeSVG(fc, wc);
    case 'city':
      return createCityBikeSVG(fc, wc);
    case 'helmet':
      return createHelmetSVG(fc, wc);
    case 'apparel':
      return createApparelSVG(fc, wc);
    default:
      return createAccessorySVG(fc, wc);
  }
}

function createRoadBikeSVG(fc, wc) {
  return `<svg viewBox="0 0 280 190" xmlns="http://www.w3.org/2000/svg">
    <!-- Shadow -->
    <ellipse cx="140" cy="183" rx="90" ry="6" fill="rgba(0,0,0,0.08)"/>
    <!-- Rear wheel -->
    <circle cx="65" cy="140" r="46" fill="none" stroke="${wc}" stroke-width="6"/>
    <circle cx="65" cy="140" r="38" fill="none" stroke="#e5e7eb" stroke-width="2"/>
    <circle cx="65" cy="140" r="7" fill="${wc}"/>
    <line x1="65" y1="94" x2="65" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="65" y1="147" x2="65" y2="186" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="19" y1="140" x2="58" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="72" y1="140" x2="111" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="33" y1="107" x2="59" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="71" y1="147" x2="97" y2="173" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="97" y1="107" x2="71" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="59" y1="147" x2="33" y2="173" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Front wheel -->
    <circle cx="215" cy="140" r="46" fill="none" stroke="${wc}" stroke-width="6"/>
    <circle cx="215" cy="140" r="38" fill="none" stroke="#e5e7eb" stroke-width="2"/>
    <circle cx="215" cy="140" r="7" fill="${wc}"/>
    <line x1="215" y1="94" x2="215" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="215" y1="147" x2="215" y2="186" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="169" y1="140" x2="208" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="140" x2="261" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="183" y1="107" x2="209" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="221" y1="147" x2="247" y2="173" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="247" y1="107" x2="221" y2="133" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="209" y1="147" x2="183" y2="173" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Frame (road geometry) -->
    <line x1="65" y1="140" x2="140" y2="115" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="140" y1="115" x2="175" y2="52" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="140" y1="115" x2="155" y2="52" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="155" y1="52" x2="175" y2="52" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="175" y1="52" x2="215" y2="140" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="65" y1="140" x2="155" y2="52" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <!-- Head tube -->
    <line x1="173" y1="46" x2="177" y2="58" stroke="${wc}" stroke-width="7" stroke-linecap="round"/>
    <!-- Drop handlebar -->
    <line x1="168" y1="44" x2="192" y2="36" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <path d="M192 36 Q200 34 198 44" fill="none" stroke="${wc}" stroke-width="3" stroke-linecap="round"/>
    <!-- Saddle post -->
    <line x1="153" y1="54" x2="150" y2="26" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <rect x="138" y="21" width="24" height="7" rx="3.5" fill="${wc}"/>
    <!-- Chainring -->
    <circle cx="140" cy="115" r="10" fill="none" stroke="${wc}" stroke-width="2.5"/>
    <circle cx="140" cy="115" r="4" fill="${wc}"/>
  </svg>`;
}

function createMTBSVG(fc, wc) {
  return `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="140" cy="193" rx="92" ry="6" fill="rgba(0,0,0,0.08)"/>
    <!-- Rear wheel (fatter) -->
    <circle cx="65" cy="148" r="48" fill="none" stroke="${wc}" stroke-width="8"/>
    <circle cx="65" cy="148" r="38" fill="none" stroke="#d1d5db" stroke-width="2"/>
    <circle cx="65" cy="148" r="7" fill="${wc}"/>
    <line x1="65" y1="100" x2="65" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="65" y1="155" x2="65" y2="196" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="17" y1="148" x2="58" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="72" y1="148" x2="113" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="31" y1="114" x2="58" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="72" y1="155" x2="99" y2="182" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="99" y1="114" x2="72" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="58" y1="155" x2="31" y2="182" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Front wheel (fatter) -->
    <circle cx="215" cy="148" r="48" fill="none" stroke="${wc}" stroke-width="8"/>
    <circle cx="215" cy="148" r="38" fill="none" stroke="#d1d5db" stroke-width="2"/>
    <circle cx="215" cy="148" r="7" fill="${wc}"/>
    <line x1="215" y1="100" x2="215" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="215" y1="155" x2="215" y2="196" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="167" y1="148" x2="208" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="148" x2="263" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="181" y1="114" x2="208" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="155" x2="249" y2="182" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="249" y1="114" x2="222" y2="141" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="208" y1="155" x2="181" y2="182" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Suspension fork -->
    <line x1="185" y1="56" x2="215" y2="148" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="193" y1="56" x2="218" y2="140" stroke="${fc}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
    <!-- Frame (slack MTB geometry) -->
    <line x1="65" y1="148" x2="140" y2="118" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="140" y1="118" x2="185" y2="56" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="140" y1="118" x2="162" y2="56" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="162" y1="56" x2="185" y2="56" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="65" y1="148" x2="162" y2="56" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <!-- Head tube -->
    <line x1="183" y1="50" x2="187" y2="62" stroke="${wc}" stroke-width="8" stroke-linecap="round"/>
    <!-- Flat bar -->
    <line x1="160" y1="48" x2="210" y2="48" stroke="${wc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="160" y1="44" x2="160" y2="52" stroke="${wc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="210" y1="44" x2="210" y2="52" stroke="${wc}" stroke-width="4" stroke-linecap="round"/>
    <!-- Saddle post -->
    <line x1="160" y1="58" x2="158" y2="28" stroke="${wc}" stroke-width="6" stroke-linecap="round"/>
    <rect x="146" y="23" width="26" height="8" rx="4" fill="${wc}"/>
    <!-- Chainring -->
    <circle cx="140" cy="118" r="11" fill="none" stroke="${wc}" stroke-width="3"/>
    <circle cx="140" cy="118" r="5" fill="${wc}"/>
  </svg>`;
}

function createEBikeSVG(fc, wc) {
  return `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="150" cy="193" rx="100" ry="6" fill="rgba(0,0,0,0.08)"/>
    <!-- Rear wheel -->
    <circle cx="70" cy="148" r="46" fill="none" stroke="${wc}" stroke-width="7"/>
    <circle cx="70" cy="148" r="37" fill="none" stroke="#d1d5db" stroke-width="2"/>
    <circle cx="70" cy="148" r="8" fill="${wc}"/>
    <line x1="70" y1="102" x2="70" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="70" y1="156" x2="70" y2="194" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="24" y1="148" x2="62" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="78" y1="148" x2="116" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="37" y1="115" x2="62" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="78" y1="156" x2="103" y2="181" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="103" y1="115" x2="78" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="62" y1="156" x2="37" y2="181" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Front wheel -->
    <circle cx="230" cy="148" r="46" fill="none" stroke="${wc}" stroke-width="7"/>
    <circle cx="230" cy="148" r="37" fill="none" stroke="#d1d5db" stroke-width="2"/>
    <circle cx="230" cy="148" r="8" fill="${wc}"/>
    <line x1="230" y1="102" x2="230" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="230" y1="156" x2="230" y2="194" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="184" y1="148" x2="222" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="238" y1="148" x2="276" y2="148" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="197" y1="115" x2="222" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="238" y1="156" x2="263" y2="181" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="263" y1="115" x2="238" y2="140" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="156" x2="197" y2="181" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Frame -->
    <line x1="70" y1="148" x2="150" y2="112" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="150" y1="112" x2="196" y2="52" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="150" y1="112" x2="167" y2="52" stroke="${fc}" stroke-width="6" stroke-linecap="round"/>
    <line x1="167" y1="52" x2="196" y2="52" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="70" y1="148" x2="167" y2="52" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="196" y1="52" x2="230" y2="148" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <!-- Battery pack on down tube -->
    <rect x="128" y="80" width="38" height="24" rx="6" fill="#1a1a2e" opacity="0.9"/>
    <rect x="131" y="83" width="12" height="18" rx="3" fill="#22c55e" opacity="0.9"/>
    <rect x="145" y="83" width="8" height="18" rx="3" fill="#22c55e" opacity="0.6"/>
    <rect x="155" y="83" width="8" height="18" rx="3" fill="#22c55e" opacity="0.3"/>
    <rect x="166" y="88" width="2" height="8" rx="1" fill="#1a1a2e"/>
    <!-- Motor hub indicator -->
    <circle cx="70" cy="148" r="12" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="3 2"/>
    <!-- Head tube -->
    <line x1="194" y1="46" x2="198" y2="58" stroke="${wc}" stroke-width="8" stroke-linecap="round"/>
    <!-- Handlebar -->
    <line x1="176" y1="44" x2="216" y2="44" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <!-- Saddle -->
    <line x1="165" y1="54" x2="163" y2="28" stroke="${wc}" stroke-width="6" stroke-linecap="round"/>
    <rect x="151" y="23" width="26" height="8" rx="4" fill="${wc}"/>
    <!-- Chainring (larger for e-motor) -->
    <circle cx="150" cy="112" r="14" fill="none" stroke="${wc}" stroke-width="3"/>
    <circle cx="150" cy="112" r="6" fill="#22c55e"/>
  </svg>`;
}

function createCityBikeSVG(fc, wc) {
  return `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="140" cy="192" rx="90" ry="6" fill="rgba(0,0,0,0.08)"/>
    <!-- Rear wheel -->
    <circle cx="65" cy="145" r="46" fill="none" stroke="${wc}" stroke-width="6"/>
    <circle cx="65" cy="145" r="37" fill="none" stroke="#e5e7eb" stroke-width="2"/>
    <circle cx="65" cy="145" r="7" fill="${wc}"/>
    <line x1="65" y1="99" x2="65" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="65" y1="152" x2="65" y2="191" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="19" y1="145" x2="58" y2="145" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="72" y1="145" x2="111" y2="145" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="33" y1="112" x2="58" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="72" y1="152" x2="97" y2="178" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="97" y1="112" x2="72" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="58" y1="152" x2="33" y2="178" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Front wheel -->
    <circle cx="215" cy="145" r="46" fill="none" stroke="${wc}" stroke-width="6"/>
    <circle cx="215" cy="145" r="37" fill="none" stroke="#e5e7eb" stroke-width="2"/>
    <circle cx="215" cy="145" r="7" fill="${wc}"/>
    <line x1="215" y1="99" x2="215" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="215" y1="152" x2="215" y2="191" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="169" y1="145" x2="208" y2="145" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="145" x2="261" y2="145" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="183" y1="112" x2="208" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="222" y1="152" x2="247" y2="178" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="247" y1="112" x2="222" y2="138" stroke="#9ca3af" stroke-width="1.5"/>
    <line x1="208" y1="152" x2="183" y2="178" stroke="#9ca3af" stroke-width="1.5"/>
    <!-- Fender rear -->
    <path d="M30 120 Q18 142 28 168" fill="none" stroke="${wc}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
    <!-- Fender front -->
    <path d="M178 120 Q166 142 176 168" fill="none" stroke="${wc}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
    <!-- Frame (upright city geometry) -->
    <line x1="65" y1="145" x2="140" y2="108" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="140" y1="108" x2="174" y2="50" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="140" y1="108" x2="155" y2="50" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="155" y1="50" x2="174" y2="50" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="65" y1="145" x2="155" y2="50" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="174" y1="50" x2="215" y2="145" stroke="${fc}" stroke-width="5" stroke-linecap="round"/>
    <!-- Rear rack -->
    <line x1="100" y1="78" x2="130" y2="108" stroke="${wc}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
    <line x1="100" y1="78" x2="90" y2="100" stroke="${wc}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
    <line x1="90" y1="100" x2="120" y2="108" stroke="${wc}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    <!-- Head tube -->
    <line x1="172" y1="44" x2="176" y2="56" stroke="${wc}" stroke-width="7" stroke-linecap="round"/>
    <!-- Upright handlebar -->
    <line x1="162" y1="48" x2="188" y2="40" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <line x1="158" y1="36" x2="168" y2="52" stroke="${wc}" stroke-width="3" stroke-linecap="round"/>
    <line x1="184" y1="36" x2="192" y2="44" stroke="${wc}" stroke-width="3" stroke-linecap="round"/>
    <!-- Saddle post (upright) -->
    <line x1="153" y1="52" x2="148" y2="22" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <rect x="136" y="17" width="26" height="8" rx="4" fill="${wc}"/>
    <!-- Chainring -->
    <circle cx="140" cy="108" r="10" fill="none" stroke="${wc}" stroke-width="2.5"/>
    <circle cx="140" cy="108" r="4" fill="${wc}"/>
  </svg>`;
}

function createHelmetSVG(fc, wc) {
  return `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="140" cy="185" rx="65" ry="8" fill="rgba(0,0,0,0.08)"/>
    <!-- Helmet shell -->
    <path d="M60 140 Q58 80 100 52 Q120 38 140 36 Q160 36 180 52 Q220 80 220 140 Z" fill="${fc}"/>
    <!-- Vents -->
    <rect x="90" y="60" width="14" height="30" rx="7" fill="${wc}" opacity="0.85"/>
    <rect x="113" y="50" width="14" height="36" rx="7" fill="${wc}" opacity="0.85"/>
    <rect x="136" y="46" width="14" height="38" rx="7" fill="${wc}" opacity="0.85"/>
    <rect x="159" y="50" width="14" height="36" rx="7" fill="${wc}" opacity="0.85"/>
    <rect x="182" y="60" width="14" height="30" rx="7" fill="${wc}" opacity="0.85"/>
    <!-- Inner padding line -->
    <path d="M65 138 Q63 84 104 58 Q122 45 140 43 Q158 45 176 58 Q215 84 215 138" fill="none" stroke="${wc}" stroke-width="3" opacity="0.3"/>
    <!-- Chin strap area -->
    <path d="M60 140 Q62 152 80 158 L80 165" fill="none" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <path d="M220 140 Q218 152 200 158 L200 165" fill="none" stroke="${fc}" stroke-width="4" stroke-linecap="round"/>
    <!-- Buckle -->
    <rect x="130" y="162" width="22" height="12" rx="4" fill="${wc}" opacity="0.9"/>
    <line x1="141" y1="162" x2="141" y2="174" stroke="${fc}" stroke-width="2"/>
    <!-- Highlight -->
    <path d="M88 70 Q100 44 140 40 Q168 40 184 60" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="6" stroke-linecap="round"/>
  </svg>`;
}

function createApparelSVG(fc, wc) {
  return `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="140" cy="190" rx="60" ry="6" fill="rgba(0,0,0,0.06)"/>
    <!-- Jersey body -->
    <path d="M80 70 L60 100 L90 112 L90 170 L190 170 L190 112 L220 100 L200 70 Z" fill="${fc}"/>
    <!-- Collar -->
    <path d="M110 70 Q120 58 140 56 Q160 58 170 70" fill="none" stroke="${wc}" stroke-width="5" stroke-linecap="round"/>
    <!-- Sleeves -->
    <path d="M80 70 L40 90 L60 105 L90 90 Z" fill="${fc}"/>
    <path d="M200 70 L240 90 L220 105 L190 90 Z" fill="${fc}"/>
    <!-- Sleeve cuff accent -->
    <line x1="40" y1="90" x2="60" y2="105" stroke="${wc}" stroke-width="4" stroke-linecap="round"/>
    <line x1="220" y1="105" x2="240" y2="90" stroke="${wc}" stroke-width="4" stroke-linecap="round"/>
    <!-- Centre zip -->
    <line x1="140" y1="62" x2="140" y2="170" stroke="${wc}" stroke-width="3" opacity="0.6"/>
    <!-- Brand stripe -->
    <rect x="90" y="115" width="100" height="14" rx="2" fill="${wc}" opacity="0.25"/>
    <!-- Pocket -->
    <rect x="106" y="148" width="30" height="18" rx="4" fill="rgba(0,0,0,0.12)"/>
    <line x1="106" y1="148" x2="136" y2="148" stroke="${wc}" stroke-width="1.5" opacity="0.4"/>
    <!-- Highlight -->
    <path d="M88 74 Q96 62 116 62" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}

function createAccessorySVG(fc, wc) {
  // Generic gear/cog icon for components like derailleurs
  return `<svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="140" cy="183" rx="55" ry="6" fill="rgba(0,0,0,0.08)"/>
    <!-- Gear body -->
    <circle cx="140" cy="95" r="50" fill="none" stroke="${fc}" stroke-width="7"/>
    <circle cx="140" cy="95" r="36" fill="none" stroke="${fc}" stroke-width="5"/>
    <circle cx="140" cy="95" r="14" fill="${fc}"/>
    <circle cx="140" cy="95" r="8" fill="${wc}"/>
    <!-- Gear teeth -->
    <rect x="136" y="36" width="8" height="16" rx="4" fill="${fc}"/>
    <rect x="136" y="139" width="8" height="16" rx="4" fill="${fc}"/>
    <rect x="81" y="91" width="16" height="8" rx="4" fill="${fc}"/>
    <rect x="183" y="91" width="16" height="8" rx="4" fill="${fc}"/>
    <rect x="98" y="53" width="8" height="16" rx="4" fill="${fc}" transform="rotate(45 102 61)"/>
    <rect x="166" y="53" width="8" height="16" rx="4" fill="${fc}" transform="rotate(-45 170 61)"/>
    <rect x="98" y="119" width="8" height="16" rx="4" fill="${fc}" transform="rotate(-45 102 127)"/>
    <rect x="166" y="119" width="8" height="16" rx="4" fill="${fc}" transform="rotate(45 170 127)"/>
    <!-- Chain link suggestion -->
    <path d="M140 145 Q140 165 155 170 Q170 175 175 165" fill="none" stroke="${wc}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
    <!-- Shimano-style branding bar -->
    <rect x="104" y="88" width="72" height="14" rx="7" fill="${wc}" opacity="0.2"/>
  </svg>`;
}

/* ===========================
   CART STATE
   =========================== */
let cart = [];

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function formatPrice(amount) {
  return amount.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}

/* ===========================
   RENDER PRODUCTS
   Uses DocumentFragment to batch DOM insertions, avoiding
   multiple reflows during high-load marketing campaigns.
   In production: also consider virtual scrolling for >100 items.
   =========================== */
function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  const noResults = document.getElementById('noResults');

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  // DocumentFragment: all inserts happen off-DOM, then attached in one operation
  const fragment = document.createDocumentFragment();

  products.forEach((p, i) => {
    const article = document.createElement('article');
    article.className = 'product-card';
    article.dataset.id = p.id;
    article.style.animationDelay = `${i * 0.04}s`;

    article.innerHTML = `
      <div class="product-image">
        ${p.badge ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>` : ''}
        ${createProductSVG(p)}
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}<br><small style="font-size:0.75rem;font-weight:400;color:var(--text-muted)">${p.categoryLabel}</small></div>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(p.price)}
            ${p.originalPrice ? `<span class="original-price">${formatPrice(p.originalPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart" data-id="${p.id}" aria-label="${p.name} in den Warenkorb legen">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            In den Warenkorb
          </button>
        </div>
      </div>
    `;

    fragment.appendChild(article);
  });

  // Single DOM mutation — triggers one reflow instead of N
  grid.replaceChildren(fragment);
}

/* ===========================
   RENDER CART
   =========================== */
function renderCart() {
  const cartItems   = document.getElementById('cartItems');
  const cartEmpty   = document.getElementById('cartEmpty');
  const cartFooter  = document.getElementById('cartFooter');
  const cartTotal   = document.getElementById('cartTotal');
  const cartBadge   = document.getElementById('cartBadge');

  const count = getCartCount();
  cartBadge.textContent = count;
  cartBadge.classList.toggle('visible', count > 0);

  if (cart.length === 0) {
    cartItems.innerHTML = '';
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
    return;
  }

  cartEmpty.style.display = 'none';
  cartFooter.style.display = 'block';
  cartTotal.textContent = formatPrice(getCartTotal());

  const fragment = document.createDocumentFragment();

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.dataset.id = item.id;
    div.innerHTML = `
      <div class="cart-item-img">${createProductSVG(item)}</div>
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Menge verringern">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-action="increase" data-id="${item.id}" aria-label="Menge erhöhen">+</button>
        </div>
      </div>
      <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      <button class="remove-item" data-id="${item.id}" aria-label="${item.name} entfernen">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
          <path d="M10 11v6M14 11v6"/>
          <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
        </svg>
      </button>
    `;
    fragment.appendChild(div);
  });

  cartItems.replaceChildren(fragment);
}

/* ===========================
   CART ACTIONS
   =========================== */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
  openCart();
  showToast(`„${product.name}" wurde hinzugefügt`, 'success');

  // Button feedback
  const btn = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
  if (btn) {
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Hinzugefügt';
    btn.style.background = '#16a34a';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = '';
    }, 1400);
  }
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  renderCart();
}

/* ===========================
   CART SIDEBAR
   =========================== */
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===========================
   FILTER & SEARCH
   Debounced search prevents excessive DOM operations during
   fast typing — key perf optimisation for high-traffic campaigns.
   In production: also debounce would gate API calls.
   =========================== */
let activeFilter = 'all';
let searchQuery  = '';

function getFilteredProducts() {
  return PRODUCTS.filter(p => {
    const matchesCat = activeFilter === 'all' || p.category === activeFilter;
    const q = searchQuery;
    const matchesSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
}

function applyFilters() {
  renderProducts(getFilteredProducts());
}

// Debounce: delays fn execution until after `wait` ms have elapsed since last call
function debounce(fn, wait) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/* ===========================
   HEADER SCROLL EFFECT
   =========================== */
function handleScroll() {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 40);
}

/* ===========================
   INIT
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  renderCart();

  // Category filter
  document.getElementById('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilters();
  });

  // Debounced search — 250 ms delay prevents per-keystroke reflows
  const debouncedSearch = debounce(e => {
    searchQuery = e.target.value.trim().toLowerCase();
    applyFilters();
  }, 250);

  document.getElementById('searchInput').addEventListener('input', debouncedSearch);

  // Add to cart (event delegation — one listener for the whole grid)
  document.getElementById('productGrid').addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart');
    if (!btn) return;
    addToCart(Number(btn.dataset.id));
  });

  // Cart quantity + remove (event delegation)
  document.getElementById('cartItems').addEventListener('click', e => {
    const qtyBtn    = e.target.closest('.qty-btn');
    const removeBtn = e.target.closest('.remove-item');

    if (qtyBtn) {
      const id    = Number(qtyBtn.dataset.id);
      const delta = qtyBtn.dataset.action === 'increase' ? 1 : -1;
      updateQty(id, delta);
    }

    if (removeBtn) removeFromCart(Number(removeBtn.dataset.id));
  });

  // Cart open/close
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);

  document.getElementById('cartContinue').addEventListener('click', () => {
    closeCart();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });

  // Checkout
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!authGetCurrentUser()) {
      closeCart();
      openAuthModal('login');
      showToast('Bitte melden Sie sich an, um zu bestellen.', 'info');
    } else {
      showToast('Weiterleitung zum Checkout …', 'success');
    }
  });

  // Mobile nav
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeAuthModal(); }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });

  authInit();
});

/* ===========================
   TOAST
   =========================== */
let toastTimer = null;

function showToast(msg, type = 'info') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = `toast toast-${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ===========================
   AUTH – STATE & STORAGE
   =========================== */
const AUTH_USERS_KEY   = 'b24_users';
const AUTH_SESSION_KEY = 'b24_session';

function authGetUsers() {
  try { return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || []; }
  catch { return []; }
}

function authSaveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function authGetCurrentUser() {
  try { return JSON.parse(sessionStorage.getItem(AUTH_SESSION_KEY)) || null; }
  catch { return null; }
}

function authSetCurrentUser(user) {
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
}

function authClearSession() {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
}

// Simple hash — demo only; in production use bcrypt on the server side
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString(36);
}

/* ===========================
   AUTH – UI STATE
   =========================== */
function authUpdateUI() {
  const user    = authGetCurrentUser();
  const btn     = document.getElementById('userBtn');
  const avatar  = document.getElementById('userAvatar');
  const nameEl  = document.getElementById('userName');
  const iconEl  = document.querySelector('.user-icon-default');
  const ddName  = document.getElementById('userDropdownName');
  const ddEmail = document.getElementById('userDropdownEmail');

  if (user) {
    const initials = user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    avatar.textContent = initials;
    avatar.style.display = 'flex';
    iconEl.style.display = 'none';
    nameEl.textContent = user.name.split(' ')[0];
    btn.classList.add('logged-in');
    ddName.textContent  = user.name;
    ddEmail.textContent = user.email;
  } else {
    avatar.style.display = 'none';
    iconEl.style.display = '';
    nameEl.textContent = 'Anmelden';
    btn.classList.remove('logged-in');
    ddName.textContent  = '';
    ddEmail.textContent = '';
  }
}

/* ===========================
   AUTH – MODAL
   =========================== */
function openAuthModal(tab = 'login') {
  document.getElementById('authOverlay').classList.add('open');
  document.getElementById('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAuthTab(tab);
  clearAuthForms();
}

function closeAuthModal() {
  document.getElementById('authOverlay').classList.remove('open');
  document.getElementById('authModal').classList.remove('open');
  document.body.style.overflow = '';
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === tab)
  );
  document.querySelectorAll('.auth-form').forEach(f =>
    f.classList.toggle('active', f.id === `${tab}Form`)
  );
}

function clearAuthForms() {
  document.querySelectorAll('.auth-form input').forEach(i => {
    i.value = '';
    i.classList.remove('error', 'valid');
  });
  document.querySelectorAll('.field-error').forEach(e => e.textContent = '');
  document.querySelectorAll('.form-alert').forEach(a => { a.className = 'form-alert'; a.textContent = ''; });
  document.getElementById('pwStrengthFill').style.width = '0%';
  document.getElementById('pwStrengthLabel').textContent = '';
}

/* ===========================
   AUTH – VALIDATION HELPERS
   =========================== */
function setFieldError(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('error');
  input.classList.remove('valid');
  error.textContent = msg;
  return false;
}

function setFieldValid(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('error');
  input.classList.add('valid');
  error.textContent = '';
  return true;
}

function clearFieldState(inputId, errorId) {
  document.getElementById(inputId).classList.remove('error', 'valid');
  document.getElementById(errorId).textContent = '';
}

function calcPasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 6)              score++;
  if (pw.length >= 10)             score++;
  if (/[A-Z]/.test(pw))           score++;
  if (/[0-9]/.test(pw))           score++;
  if (/[^A-Za-z0-9]/.test(pw))   score++;
  return score; // 0–5
}

function updatePasswordStrength(pw) {
  const fill  = document.getElementById('pwStrengthFill');
  const label = document.getElementById('pwStrengthLabel');
  if (!pw) { fill.style.width = '0%'; label.textContent = ''; return; }

  const score  = calcPasswordStrength(pw);
  const levels = [
    { pct: '10%',  color: '#dc2626', text: 'Sehr schwach' },
    { pct: '30%',  color: '#f97316', text: 'Schwach' },
    { pct: '55%',  color: '#f5a623', text: 'Mittel' },
    { pct: '80%',  color: '#84cc16', text: 'Stark' },
    { pct: '100%', color: '#16a34a', text: 'Sehr stark' },
  ];
  const lvl = levels[Math.min(score, 4)];
  fill.style.width      = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent     = lvl.text;
  label.style.color     = lvl.color;
}

/* ===========================
   AUTH – REGISTER
   =========================== */
function handleRegister(e) {
  e.preventDefault();
  let valid = true;

  const name   = document.getElementById('regName').value.trim();
  const email  = document.getElementById('regEmail').value.trim();
  const pw     = document.getElementById('regPassword').value;
  const pwConf = document.getElementById('regPasswordConfirm').value;

  if (name.length < 2) {
    valid = setFieldError('regName', 'regNameError', 'Bitte geben Sie Ihren Namen ein.');
  } else {
    setFieldValid('regName', 'regNameError');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    valid = setFieldError('regEmail', 'regEmailError', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
  } else {
    setFieldValid('regEmail', 'regEmailError');
  }

  if (pw.length < 6) {
    valid = setFieldError('regPassword', 'regPasswordError', 'Das Passwort muss mind. 6 Zeichen haben.');
  } else {
    setFieldValid('regPassword', 'regPasswordError');
  }

  if (pw !== pwConf) {
    valid = setFieldError('regPasswordConfirm', 'regPasswordConfirmError', 'Die Passwörter stimmen nicht überein.');
  } else if (pwConf) {
    setFieldValid('regPasswordConfirm', 'regPasswordConfirmError');
  }

  if (!valid) return;

  const users = authGetUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    const alertEl = document.getElementById('registerAlert');
    alertEl.textContent = 'Diese E-Mail-Adresse ist bereits registriert.';
    alertEl.className = 'form-alert error';
    setFieldError('regEmail', 'regEmailError', 'E-Mail bereits vergeben.');
    return;
  }

  const newUser = { id: Date.now(), name, email, pwHash: simpleHash(pw) };
  users.push(newUser);
  authSaveUsers(users);

  authSetCurrentUser({ id: newUser.id, name, email });
  authUpdateUI();
  closeAuthModal();
  showToast(`Willkommen bei Bike24, ${name.split(' ')[0]}!`, 'success');
}

/* ===========================
   AUTH – LOGIN
   =========================== */
function handleLogin(e) {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('loginEmail').value.trim();
  const pw    = document.getElementById('loginPassword').value;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    valid = setFieldError('loginEmail', 'loginEmailError', 'Bitte geben Sie eine gültige E-Mail-Adresse ein.');
  } else {
    setFieldValid('loginEmail', 'loginEmailError');
  }

  if (!pw) {
    valid = setFieldError('loginPassword', 'loginPasswordError', 'Bitte geben Sie Ihr Passwort ein.');
  } else {
    clearFieldState('loginPassword', 'loginPasswordError');
  }

  if (!valid) return;

  const users = authGetUsers();
  const user  = users.find(u =>
    u.email.toLowerCase() === email.toLowerCase() &&
    u.pwHash === simpleHash(pw)
  );

  if (!user) {
    const alertEl = document.getElementById('loginAlert');
    alertEl.textContent = 'E-Mail oder Passwort ist nicht korrekt.';
    alertEl.className = 'form-alert error';
    document.getElementById('loginPassword').classList.add('error');
    return;
  }

  authSetCurrentUser({ id: user.id, name: user.name, email: user.email });
  authUpdateUI();
  closeAuthModal();
  showToast(`Willkommen zurück, ${user.name.split(' ')[0]}!`, 'success');
}

/* ===========================
   AUTH – LOGOUT
   =========================== */
function handleLogout() {
  authClearSession();
  authUpdateUI();
  document.getElementById('userDropdown').classList.remove('open');
  showToast('Sie wurden abgemeldet.', 'info');
}

/* ===========================
   AUTH – INIT
   =========================== */
function authInit() {
  authUpdateUI();

  document.getElementById('userBtn').addEventListener('click', () => {
    if (authGetCurrentUser()) {
      document.getElementById('userDropdown').classList.toggle('open');
    } else {
      openAuthModal('login');
    }
  });

  // Close dropdown on outside click
  document.addEventListener('click', e => {
    if (!document.getElementById('userMenuWrapper').contains(e.target)) {
      document.getElementById('userDropdown').classList.remove('open');
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', handleLogout);

  document.getElementById('authOverlay').addEventListener('click', closeAuthModal);
  document.getElementById('authModalClose').addEventListener('click', closeAuthModal);

  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchAuthTab(tab.dataset.tab);
      clearAuthForms();
    });
  });

  document.querySelectorAll('.link-btn[data-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchAuthTab(btn.dataset.switch);
      clearAuthForms();
    });
  });

  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);

  // Password visibility toggle
  document.querySelectorAll('.toggle-pw').forEach(btn => {
    btn.addEventListener('click', () => {
      const input   = document.getElementById(btn.dataset.target);
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.querySelector('.eye-show').style.display = isHidden ? 'none' : '';
      btn.querySelector('.eye-hide').style.display = isHidden ? ''     : 'none';
    });
  });

  // Live password strength
  document.getElementById('regPassword').addEventListener('input', e => {
    updatePasswordStrength(e.target.value);
  });

  // Blur validation
  document.getElementById('regEmail').addEventListener('blur', e => {
    const v = e.target.value.trim();
    if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      setFieldError('regEmail', 'regEmailError', 'Ungültige E-Mail-Adresse.');
    else if (v)
      setFieldValid('regEmail', 'regEmailError');
  });

  document.getElementById('regPasswordConfirm').addEventListener('input', e => {
    const pw = document.getElementById('regPassword').value;
    if (e.target.value && e.target.value !== pw)
      setFieldError('regPasswordConfirm', 'regPasswordConfirmError', 'Passwörter stimmen nicht überein.');
    else if (e.target.value)
      setFieldValid('regPasswordConfirm', 'regPasswordConfirmError');
  });
}
