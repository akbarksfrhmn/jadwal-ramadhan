import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Jadwal Imsakiyah Ramadhan | Premium Tracker",
  description: "Jadwal Imsakiyah, Subuh, dan Maghrib selama bulan suci Ramadhan untuk seluruh kota di Indonesia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <div className="fixed inset-0 z-[-1] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        {children}
      </body>
    </html>
  );
}
