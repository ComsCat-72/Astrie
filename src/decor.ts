// The desk around the notebook: flowers, coffee, laptop and pen, all drawn with SVG

function flower(x: number, y: number, r: number, color: string, petals = 8, center = "#f2b92c") {
  let svg = "";
  for (let i = 0; i < petals; i++) {
    svg += `<ellipse cx="${x}" cy="${y - r * 0.55}" rx="${r * 0.32}" ry="${r * 0.55}" fill="${color}"
      stroke="#0002" transform="rotate(${(360 / petals) * i} ${x} ${y})"/>`;
  }
  return `${svg}<circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="${center}"/>`;
}

function leaf(x: number, y: number, angle: number, size = 34) {
  return `<ellipse cx="${x}" cy="${y}" rx="${size}" ry="${size * 0.42}" fill="#3f6b32"
    transform="rotate(${angle} ${x} ${y})"/>`;
}

const svg = (name: string, box: string, body: string) =>
  `<svg class="decor ${name}" viewBox="0 0 ${box}" aria-hidden="true">${body}</svg>`;

const bouquet = svg("bouquet", "220 220", [
  leaf(95, 120, 40, 50), leaf(150, 45, -20), leaf(40, 160, 75, 45), leaf(120, 90, 15),
  flower(30, 30, 48, "#8e1650", 12), flower(100, 45, 42, "#ef6550"), flower(45, 105, 38, "#a81f5c", 12),
  flower(162, 25, 18, "#fff", 5), flower(125, 100, 17, "#fff", 5), flower(178, 62, 14, "#fff", 5),
  flower(92, 150, 20, "#fff", 5), flower(30, 182, 17, "#fff", 5), flower(65, 205, 12, "#fff", 5),
].join(""));

const marigolds = svg("marigolds", "170 220", [
  `<path d="M110 90Q120 160 165 215" stroke="#3f6b32" stroke-width="6" fill="none"/>`,
  leaf(118, 150, 35, 30), leaf(150, 165, -50, 28),
  flower(75, 55, 44, "#f07a24", 14, "#c9540f"), flower(128, 68, 40, "#f79a3e", 14, "#c9540f"),
  flower(98, 105, 42, "#e96a1c", 14, "#c9540f"),
].join(""));

const coffee = svg("coffee", "150 130", `
  <ellipse cx="66" cy="70" rx="60" ry="58" fill="#0004"/>
  <path d="M112 45q34-4 30 20t-34 20" stroke="#f4f1ec" stroke-width="12" fill="none"/>
  <circle cx="62" cy="62" r="56" fill="#f4f1ec"/>
  <circle cx="62" cy="62" r="45" fill="#2a130a"/>
  <path d="M32 46q14-20 40-18" stroke="#fff5" stroke-width="4" fill="none" stroke-linecap="round"/>`);

const keys = Array.from({ length: 28 }, (_, i) =>
  `<rect x="${24 + (i % 7) * 30}" y="${14 + Math.floor(i / 7) * 24}" width="25" height="19" rx="3" fill="#fafafa"/>`
).join("");

const laptop = svg("laptop", "240 160",
  `<rect width="260" height="160" rx="14" fill="#c9cbce"/>${keys}
   <rect x="80" y="116" width="100" height="38" rx="5" fill="#bbbdc1"/>`);

const pen = svg("pen", "40 260", `
  <rect x="12" y="20" width="16" height="200" rx="6" fill="#eceae6"/>
  <rect x="12" y="10" width="16" height="70" rx="5" fill="#c4c7cc"/>
  <rect x="24" y="22" width="5" height="70" rx="2" fill="#8d9197"/>
  <path d="M12 220h16l-8 32z" fill="#9a9ea4"/>`);

const petals = svg("petals", "100 100", [
  [12, 20], [70, 10], [40, 55], [85, 70], [20, 85],
].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#b8325c"/>`).join(""));

export function addDecor() {
  document.body.insertAdjacentHTML("afterbegin", bouquet + marigolds + coffee + laptop + pen + petals);
}