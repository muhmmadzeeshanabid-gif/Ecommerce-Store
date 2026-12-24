export default function sitemap() {
  const base = "https://nova-textile.vercel.app";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${base}/#collection/unstitched`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/#collection/watches`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#collection/fragrances`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#collection/cufflinks`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/#collection/sale`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
  ];
}
