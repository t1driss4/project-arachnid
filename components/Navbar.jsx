"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { name: "HOMEBASE", href: "/" },
  { name: "MISSIONS", href: "/projects" }, // Portfolio
  { name: "IDENTITY", href: "/about" },   // À propos
  { name: "SIGNAL", href: "/contact" },   // Contact
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        {/* --- BARRE PRINCIPALE --- */}
        <div className="flex items-center justify-between px-6 py-4 md:px-12">
          
          {/* LOGO GLITCH */}
          <Link href="/" className="group relative z-50">
            <h1 className="font-title text-3xl text-white tracking-tighter group-hover:animate-glitch">
              SPIDER<span className="text-spider-red">.DEV</span>
            </h1>
            <div className="absolute -inset-1 bg-spider-blue opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-100" />
          </Link>

          {/* MENU DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <Link 
                key={index} 
                href={link.href}
                className="font-body font-bold text-sm tracking-[0.2em] text-gray-400 hover:text-spider-red transition-colors relative group"
              >
                <span className="relative z-10">{link.name}</span>
                {/* Petit point rouge qui apparaît au survol */}
                <span className="absolute -bottom-2 left-1/2 w-0 h-0.5 bg-spider-red group-hover:w-full group-hover:left-0 transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* BOUTON MENU MOBILE */}
          <button 
            className="md:hidden z-50 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-8 h-8 text-spider-red" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* --- NEWS TICKER (BANDE DÉFILANTE) --- */}
        <div className="w-full bg-spider-red/90 overflow-hidden py-1 border-y border-black">
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center mx-4">
                <Zap className="w-3 h-3 text-black mr-2 fill-current" />
                <span className="font-body font-bold text-xs text-black tracking-widest uppercase">
                  BREAKING NEWS: NOUVEAU PROJET DÉPLOYÉ // DISPONIBLE POUR FREELANCE // SPIDER-SENSE TINGLING // 
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* --- MENU PLEIN ÉCRAN MOBILE --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="fixed inset-0 z-40 bg-spider-dark flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none" />
            
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-title text-6xl text-transparent stroke-white stroke-2 hover:text-spider-red hover:stroke-none transition-all duration-300 uppercase italic"
                  style={{ WebkitTextStroke: "1px white" }}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Décoration style BD en bas */}
            <div className="absolute bottom-10 font-body text-gray-500 text-xs tracking-widest">
              EARTH-616 // NEW YORK CITY
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}