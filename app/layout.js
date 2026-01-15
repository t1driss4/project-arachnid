import { Anton, Roboto_Condensed } from "next/font/google";
import Navbar from "@/components/Navbar"; // <-- Import
import SpiderCursor from "@/components/SpiderCursor";
import "./globals.css";

const anton = Anton({ 
  weight: '400',
  subsets: ["latin"],
  variable: "--font-anton",
  display: 'swap',
});

const roboto = Roboto_Condensed({ 
  subsets: ["latin"], 
  weight: ['300', '400', '700'],
  variable: "--font-roboto",
  display: 'swap',
});

export const metadata = {
  title: "PROJECT: ARACHNID",
  description: "Portfolio Développeur Créatif",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${anton.variable} ${roboto.variable}`}>
      <body className="bg-spider-dark font-body text-white antialiased cursor-none selection:bg-spider-red selection:text-black">
        
        <SpiderCursor />
        <Navbar /> {/* <-- La Navbar est ici */}
        
        <div className="fixed inset-0 z-[-1] bg-halftone opacity-20 pointer-events-none" />
        
        {/* Padding-top pour ne pas être caché par la navbar fixe */}
        <main className="pt-24 min-h-screen">
          {children}
        </main>

      </body>
    </html>
  );
}