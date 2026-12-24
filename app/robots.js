export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nova-textile.vercel.app/sitemap.xml",
  };
}
