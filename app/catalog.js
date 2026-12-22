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
  "Navy Cotton",
  "Ivory Linen",
  "Sage Blend",
].map((name, i) => ({
  name,
  i,
  cat: i>=12?"Clothing":[
    "Clothing",
    "Watches",
    "Fragrances",
    "Accessories",
    "Clothing",
    "Cufflinks",
    "Clothing",
    "Accessories",
    "Clothing",
    "Accessories",
    "Fragrances",
    "Clothing",
  ][i],
  price: [
    6490, 18900, 4193, 6490, 7192, 4950, 3200, 4193, 2450, 7192, 2990, 3003, 3750, 4720, 8900, 4193, 6490, 7192,
  ][i],
  off: { 12:30, 14:20, 6: 20, 4: 30, 10: 20 }[i],
  rating: [4.9, 4.8, 4.9, 4.7, 4.8, 4.9, 4.8, 4.7, 4.9, 4.7, 4.8, 4.9, 4.8, 4.9, 4.8][i],
}));
export const rates = {
    12: [4193,5250,6300,24850],
    13: [6490,7900,9300,36000],
    14: [7192,8990,10788,42000],
    0: [6490, 7900, 9300, 36000],
    4: [4193, 5250, 6300, 24850],
    6: [7192, 8990, 10788, 42000],
  },
  lengths = ["4 m", "5 m", "6 m", "Full thaan"];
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
