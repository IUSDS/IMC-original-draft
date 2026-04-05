// src/app/layout.jsx
import "./globals.css";
import localFont from "next/font/local";

const sansation = localFont({
  src: "../fonts/Sansation-Regular.woff2",
  variable: "--font-sansation",
  display: "swap",
});

// NEW: Genos
const genos = localFont({
  src: "../fonts/Bellefair-Regular.woff2",
  variable: "--font-bellefair",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sansation.variable} ${genos.variable}`}>
      <body>{children}</body>
    </html>
  );
}