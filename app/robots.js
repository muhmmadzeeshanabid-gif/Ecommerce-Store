export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/api/"],
      },
    ],
    sitemap: "https://nova-textile.vercel.app/sitemap.xml",
    host: "https://nova-textile.vercel.app",
  };
}
