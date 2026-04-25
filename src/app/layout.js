import "./globals.css";

export const metadata = {
  title: "BBB Trust Directory Demo",
  description: "Production-style BBB-like business trust platform demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}