import "./globals.css";
export const metadata = {
  title: "Nova Textile | Unstitched Menswear",
  description:
    "Discover unstitched fabrics, watches, fragrances and accessories.",
  robots: { index: false },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
