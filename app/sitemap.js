export default function sitemap() {
  const base = "https://nova-textile.vercel.app";
  const now = new Date();
  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
