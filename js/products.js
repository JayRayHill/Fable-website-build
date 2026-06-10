/* ============================================================
   Double Divots — Product catalog + SVG artwork
   Each product gets hand-drawn SVG line art so the site is
   fully self-contained (no image hosting required).
   ============================================================ */

const ART = {
  polo: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 38 L100 52 L130 38 L162 56 L150 92 L138 86 L138 162 L62 162 L62 86 L50 92 L38 56 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M70 38 L100 52 L130 38" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100 52 L100 90" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="72" r="3.5" fill="${ink}"/>
      <circle cx="100" cy="84" r="3.5" fill="${ink}"/>
      <path d="M86 44 L100 52 L114 44" stroke="${ink}" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <circle cx="124" cy="128" r="10" fill="#fffdf6" stroke="${ink}" stroke-width="4"/>
      <path d="M120 128 h8 M124 124 v8" stroke="${ink}" stroke-width="2.5"/>
    </svg>`,
  tee: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M76 38 Q100 56 124 38 L162 56 L148 90 L136 84 L136 162 L64 162 L64 84 L52 90 L38 56 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M76 38 Q100 56 124 38" stroke="${ink}" stroke-width="5" fill="none"/>
      <text x="100" y="112" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="16"
        text-anchor="middle" fill="${ink}">SHANK</text>
      <text x="100" y="130" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="12"
        text-anchor="middle" fill="${ink}">HAPPENS</text>
    </svg>`,
  hoodie: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M72 50 Q100 30 128 50 L160 64 L148 98 L138 92 L138 164 L62 164 L62 92 L52 98 L40 64 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M76 52 Q100 76 124 52 Q120 38 100 38 Q80 38 76 52 Z" fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M92 70 v18 M108 70 v18" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M76 120 h48 v30 h-48 Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="100" cy="106" r="9" fill="#fffdf6" stroke="${ink}" stroke-width="3.5"/>
    </svg>`,
  quarterzip: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M72 42 L100 54 L128 42 L160 58 L148 94 L138 88 L138 162 L62 162 L62 88 L52 94 L40 58 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M84 40 q0 -10 16 -10 q16 0 16 10" stroke="${ink}" stroke-width="5" fill="none"/>
      <path d="M100 54 V104" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <rect x="95" y="98" width="10" height="12" rx="2" fill="${ink}"/>
      <path d="M62 132 h76" stroke="${ink}" stroke-width="4" stroke-dasharray="8 7"/>
    </svg>`,
  cap: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M56 104 Q56 56 100 56 Q144 56 144 104 Z" fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100 56 V104" stroke="${ink}" stroke-width="4"/>
      <path d="M70 64 Q60 80 58 104 M130 64 Q140 80 142 104" stroke="${ink}" stroke-width="3" fill="none"/>
      <path d="M48 104 H152 Q166 104 164 116 Q140 124 100 124 Q60 124 36 116 Q34 104 48 104 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <text x="100" y="96" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="20"
        text-anchor="middle" fill="${ink}">DD</text>
      <path d="M64 140 q36 14 72 0" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>
    </svg>`,
  bucket: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M72 58 Q100 48 128 58 L138 96 H62 Z" fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M50 96 H150 L160 122 Q100 136 40 122 Z" fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M62 96 H138" stroke="${ink}" stroke-width="4"/>
      <circle cx="100" cy="78" r="8" fill="#fffdf6" stroke="${ink}" stroke-width="3.5"/>
      <path d="M58 148 q42 16 84 0" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>
    </svg>`,
  joggers: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M66 40 H134 L142 110 L132 158 H106 L100 90 L94 158 H68 L58 110 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M66 54 H134" stroke="${ink}" stroke-width="4"/>
      <path d="M84 46 a4 4 0 1 0 0.1 0 M116 46 a4 4 0 1 0 0.1 0" fill="${ink}"/>
      <path d="M68 152 h26 M106 152 h26" stroke="${ink}" stroke-width="5"/>
      <circle cx="124" cy="76" r="8" fill="#fffdf6" stroke="${ink}" stroke-width="3"/>
    </svg>`,
  glove: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M76 162 V96 L60 70 Q56 60 64 56 Q72 52 78 62 L86 76 V44 Q86 34 94 34 Q102 34 102 44 V70 V38 Q102 28 110 28 Q118 28 118 38 V72 V46 Q118 36 126 36 Q134 36 134 46 V80 V62 Q134 52 141 53 Q148 54 148 64 V118 Q148 142 134 152 L130 162 Z"
        fill="${accent}" stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M76 140 H130" stroke="${ink}" stroke-width="4"/>
      <circle cx="112" cy="118" r="9" fill="#fffdf6" stroke="${ink}" stroke-width="3.5"/>
    </svg>`,
  towel: (ink, accent) => `
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="46" width="80" height="112" rx="8" fill="${accent}" stroke="${ink}" stroke-width="5"/>
      <path d="M60 70 h80 M60 134 h80" stroke="${ink}" stroke-width="4"/>
      <circle cx="100" cy="102" r="16" fill="#fffdf6" stroke="${ink}" stroke-width="4"/>
      <text x="100" y="108" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="14"
        text-anchor="middle" fill="${ink}">DD</text>
      <circle cx="100" cy="38" r="7" fill="none" stroke="${ink}" stroke-width="4"/>
    </svg>`,
};

const PRODUCTS = [
  {
    id: "mulligan-polo",
    name: "The Mulligan Polo",
    price: 68,
    category: "tops",
    tag: "Best Seller",
    bg: "#0b3d2e",
    ink: "#fffdf6",
    accent: "#1c6b50",
    art: "polo",
    blurb: "Four-way stretch, sweat-wicking, and forgiving — just like your playing partners. Looks just as good on the patio as it does on the tee box.",
  },
  {
    id: "shank-happens-tee",
    name: "Shank Happens Tee",
    price: 38,
    category: "tops",
    tag: "New",
    bg: "#e8fb5a",
    ink: "#10131a",
    accent: "#fffdf6",
    art: "tee",
    blurb: "Heavyweight cotton with a message every golfer needs to hear. Wear it as a warning. Wear it as an apology.",
  },
  {
    id: "breakfast-ball-hoodie",
    name: "Breakfast Ball Hoodie",
    price: 98,
    category: "tops",
    tag: "Best Seller",
    bg: "#ff5c39",
    ink: "#10131a",
    accent: "#ffd9cf",
    art: "hoodie",
    blurb: "For 7am tee times and the do-over drive that follows. Brushed fleece interior, kangaroo pocket sized for two sleeves of balls.",
  },
  {
    id: "three-putt-quarter-zip",
    name: "Three-Putt Quarter Zip",
    price: 88,
    category: "tops",
    tag: "",
    bg: "#10131a",
    ink: "#fffdf6",
    accent: "#2a3040",
    art: "quarterzip",
    blurb: "Mid-layer luxury for when the greens get cold and your putting gets colder. Zips high to hide the scorecard frown.",
  },
  {
    id: "forehead-rope-hat",
    name: "Fore!head Rope Hat",
    price: 42,
    category: "headwear",
    tag: "Best Seller",
    bg: "#fffdf6",
    ink: "#10131a",
    accent: "#e8fb5a",
    art: "cap",
    blurb: "Classic rope detail, structured crown, unstructured short game. The official hat of yelling 'FORE' with confidence.",
  },
  {
    id: "sandbagger-bucket",
    name: "Sandbagger Bucket Hat",
    price: 46,
    category: "headwear",
    tag: "New",
    bg: "#1c6b50",
    ink: "#fffdf6",
    accent: "#0b3d2e",
    art: "bucket",
    blurb: "Full sun coverage for the guy who 'hasn't played in months' and then stripes one down the middle. We see you.",
  },
  {
    id: "cart-path-joggers",
    name: "Cart Path Only Joggers",
    price: 78,
    category: "bottoms",
    tag: "",
    bg: "#d8d4c5",
    ink: "#10131a",
    accent: "#fffdf6",
    art: "joggers",
    blurb: "Tapered fit, four pockets, and stretchy enough for the deepest cart-seat slouch. Course rules apply.",
  },
  {
    id: "gimme-glove",
    name: "The Gimme Glove",
    price: 28,
    category: "accessories",
    tag: "",
    bg: "#e8fb5a",
    ink: "#10131a",
    accent: "#fffdf6",
    art: "glove",
    blurb: "Cabretta leather feel without the tour price. Grips the club perfectly while you wave off that two-footer.",
  },
  {
    id: "ball-finder-towel",
    name: "Ball Finder Towel",
    price: 24,
    category: "accessories",
    tag: "New",
    bg: "#ff5c39",
    ink: "#10131a",
    accent: "#ffd9cf",
    art: "towel",
    blurb: "Waffle-knit, clip-on, and absorbent enough for clubs, hands, and the tears after a water ball. Doesn't actually find balls.",
  },
];

function productArt(p) {
  return ART[p.art](p.ink, p.accent);
}

function formatPrice(n) {
  return "$" + n.toFixed(2);
}
