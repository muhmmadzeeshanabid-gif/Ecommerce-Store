import cloth from "./fabrics.json";
export const items = [
  "Linen Fabric",
  "Regent Automatic",
  "Noir Eau de Parfum",
  "",
  "Ivory Cotton",
  "Onyx Cufflinks",
  "Classic Blended Fabric",
  "",
  "",
  "",
  "Oud Reserve",
  "",
  "", "", "",
  "Mocha Wash & Wear",
  "Obsidian Karandi",
  "Charcoal Dobby",
  "Merlot Khaddar",
  "Ocean Chronograph",
  "Aurum Cufflinks",
  "Heritage Leather Watch",
  "Azure Eau de Parfum",
  "Pearl Cufflinks",
].map((name,i)=>({
  name,i,
  cat: ["Clothing","Watches","Fragrances","","Clothing","Cufflinks","Clothing","","","","Fragrances","","","","","Clothing","Clothing","Clothing","Clothing","Watches","Cufflinks","Watches","Fragrances","Cufflinks"][i],
  price: [6490,18900,4950,0,4193,2450,7192,0,0,0,4720,0,0,0,0,5550,7950,6750,6250,15900,2850,12900,5450,3250][i],
  off: {4:30,6:20,10:20,15:25,16:25,17:10,18:20,19:25,20:25,22:15}[i],
  rating: [4.9,4.8,4.9,0,4.8,4.9,4.8,0,0,0,4.8,0,0,0,0,4.9,4.8,4.9,4.7,4.8,4.9,4.8,4.8,4.7][i]
}));
export const rates = {
    15:[5550,6800,7990,32500],
    16:[7950,9650,11500,45000],
    17:[6750,8290,9750,39500],
    18:[6250,7690,8950,35500],
    0: [6490, 7900, 9300, 36000],
    4: [4193, 5250, 6300, 24850],
    6: [7192, 8990, 10788, 42000],
  },
  lengths = ["4 m", "5 m", "6 m", "Full thaan"];
// Keep established product URLs and Nova's price tiers.
const slots = [0,4,6,15,16,17,18];
cloth.fabrics.forEach(({family,shade,photos}, index) => {
  const i = slots[index] ?? items.length;
  const template = items.find(product => product.family === family) ?? items[slots[index % slots.length]];
  rates[i] = rates[template.i];
  items[i] = {
    ...template, i, family, shade, name: family + " – " + shade,
    photos: photos.map(id => cloth.images[id])
  };
});
export const reviews = [
  [
    "Hamza",
    "Linen Fabric",
    "The weave is light and the olive shade looks even better in daylight. Four metres was just right for my tailor.",
  ],
  [
    "Saad",
    "Regent Automatic",
    "The green dial looks almost black indoors. It catches the light beautifully outside.",
  ],
  [
    "Bilal",
    "Oud Reserve",
    "A warm, woody scent. I wear it on evenings out and can still smell it on my collar the next day.",
  ],
  [
    "Fahad",
    "Classic Blended Fabric",
    "I chose the five-metre cut for a looser fit. The navy is slightly darker than I expected.",
  ],
  [
    "Ali",
    "Onyx Cufflinks",
    "Small enough for everyday wear. They look particularly good with a white kurta.",
  ],
];
export const ids = [0, 1, 10, 6, 5],
  titles = [
    "A light summer weave",
    "A dial that changes in the light",
    "Warm, woody and lasting",
    "Enough for a relaxed fit",
    "A subtle finishing touch",
  ];
export const shades = ["Sage", "Midnight navy", "Ivory"],
  hues = ["#67734e", "#15253b", "#efe6cf"];
export const slides = [
  [
    "Menswear",
    "Sage in season",
    "Fine embroidery follows the collar and placket of this soft sage kurta. Pair it with an ivory shalwar for a summer evening.",
  ],
  [
    "Watches & cufflinks",
    "A touch of jade",
    "A deep green dial framed in brushed steel. Matching cufflinks bring the same quiet colour to a crisp white cuff.",
  ],
  [
    "Fragrances",
    "Amber Oud",
    "Warm amber gives way to smoky oud, leaving a soft trace of wood on the collar of your kurta.",
  ],
];
