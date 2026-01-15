"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code2, Layers, Zap } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // --- PARALLAXE ---
  // Le fond (Ciel) bouge lentement
  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  // Les immeubles (Midground) bougent normalement
  const yCity = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  // Le texte (Foreground) bouge vite pour créer la profondeur
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative min-h-[200vh] overflow-hidden bg-spider-dark">
      
      {/* --- SECTION 1 : LE HERO (Rooftop) --- */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* 1. LAYER : SKYLINE (Générée en CSS) */}
        <motion.div 
            style={{ y: yCity }}
            className="absolute bottom-0 left-0 right-0 h-1/2 z-0 flex items-end justify-center px-4 opacity-40 pointer-events-none"
        >
             {/* On génère des barres noires pour faire les immeubles */}
             <div className="w-full max-w-7xl flex items-end justify-between space-x-1">
                {[...Array(20)].map((_, i) => {
                    const height = Math.floor(Math.random() * (80 - 20) + 20) + "%";
                    return (
                        <div key={i} className="w-full bg-gray-900 border-t border-gray-800 relative" style={{ height }}>
                            {/* Fenêtres allumées aléatoirement */}
                            <div className="absolute top-4 left-2 w-1 h-1 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s`}} />
                            <div className="absolute top-10 right-2 w-1 h-1 bg-red-500 rounded-full" />
                        </div>
                    )
                })}
             </div>
        </motion.div>

        {/* 2. LAYER : BACKGROUND GLOW (Spider-Signal) */}
        <motion.div 
            style={{ y: yBackground }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-spider-red/10 blur-[150px] rounded-full z-0" 
        />

        {/* 3. LAYER : CONTENU PRINCIPAL */}
        <motion.div 
          style={{ y: yText }}
          className="relative z-10 text-center px-6 max-w-5xl"
        >
            {/* Badge Tech */}
            <motion.div 
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 bg-spider-blue text-black font-body font-bold text-xs uppercase tracking-widest px-3 py-1 mb-6 -skew-x-12"
            >
                <Zap className="w-3 h-3 fill-black" />
                System_Online // V2.4
            </motion.div>

            {/* Gros Titre IMPACT */}
            <div className="relative font-title text-7xl md:text-9xl uppercase leading-[0.85] tracking-tighter text-white mix-blend-screen">
                <motion.div
                    initial={{ scale: 3, opacity: 0, filter: "blur(20px)" }}
                    animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
                >
                    Friendly
                </motion.div>
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6, type: "spring" }}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-spider-red to-orange-600"
                >
                    Neighborhood
                </motion.div>
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                >
                    Developer
                </motion.div>
                
                {/* Effet Glitch Décoratif */}
                <div className="absolute top-0 left-1 w-full h-full text-spider-blue opacity-30 mix-blend-overlay animate-glitch pointer-events-none" aria-hidden="true">
                    FRIENDLY<br/>NEIGHBORHOOD<br/>DEVELOPER
                </div>
            </div>

            {/* Description */}
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 text-xl text-gray-400 max-w-2xl mx-auto font-body font-light"
            >
                Je tisse des toiles numériques complexes. Spécialisé en 
                <span className="text-white font-bold mx-1 bg-spider-red/20 px-1">Next.js</span> 
                et expériences immersives.
            </motion.p>

            {/* CTA Bouton */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
            >
                <Link href="/projects" className="group relative px-8 py-4 bg-spider-red text-white font-title text-xl uppercase tracking-wider overflow-hidden clip-path-polygon">
                    <span className="relative z-10 flex items-center gap-2">
                        Explorer le Spider-Verse <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    {/* Hover Effect : Slide blanc */}
                    <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-0 mix-blend-difference" />
                </Link>

                <Link href="/contact" className="text-gray-400 font-body uppercase tracking-widest text-sm hover:text-spider-blue transition-colors underline decoration-spider-blue/30 underline-offset-8">
                    Contacter le QG
                </Link>
            </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-600 flex flex-col items-center gap-2"
        >
            <span className="text-[10px] font-mono tracking-widest uppercase">Scroll Down</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-spider-red to-transparent" />
        </motion.div>

      </section>

      {/* --- SECTION 2 : COMIC PANELS (Features) --- */}
      <section className="relative z-20 py-24 px-6 bg-spider-dark border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
            {/* Titre de Section */}
            <div className="mb-16 flex items-end gap-4">
                <h2 className="font-title text-6xl text-white uppercase">
                    Mes <span className="text-stroke-red text-transparent" style={{ WebkitTextStroke: "1px #ff003c" }}>Pouvoirs</span>
                </h2>
                <div className="h-1 flex-grow bg-gray-800 mb-4 relative">
                    <div className="absolute top-0 left-0 h-full w-1/3 bg-spider-blue" />
                </div>
            </div>

            {/* Grille style BD */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Case 1 */}
                <div className="relative group h-80 border-2 border-gray-800 bg-gray-900/50 p-6 overflow-hidden transition-colors hover:border-spider-red">
                    <div className="absolute -right-10 -top-10 text-gray-800 opacity-20 group-hover:opacity-100 group-hover:text-spider-red/20 transition-all duration-500">
                        <Code2 size={200} />
                    </div>
                    <h3 className="font-title text-3xl text-white mb-4 italic uppercase">Web Weaver</h3>
                    <p className="font-body text-gray-400 leading-relaxed">
                        Expert en tissage de code propre. Architecture Next.js robuste et composants React réutilisables.
                    </p>
                    <div className="absolute bottom-4 left-4 font-mono text-xs text-spider-blue">#FRONTEND_MASTERY</div>
                </div>

                {/* Case 2 */}
                <div className="relative group h-80 border-2 border-gray-800 bg-gray-900/50 p-6 overflow-hidden transition-colors hover:border-spider-blue">
                    <div className="absolute -right-10 -top-10 text-gray-800 opacity-20 group-hover:opacity-100 group-hover:text-spider-blue/20 transition-all duration-500">
                        <Layers size={200} />
                    </div>
                    <h3 className="font-title text-3xl text-white mb-4 italic uppercase">Multiverse UI</h3>
                    <p className="font-body text-gray-400 leading-relaxed">
                        Design d'interfaces qui traversent les dimensions. Animations fluides et accessibilité universelle.
                    </p>
                    <div className="absolute bottom-4 left-4 font-mono text-xs text-spider-red">#DESIGN_SYSTEMS</div>
                </div>

                {/* Case 3 */}
                <div className="relative group h-80 border-2 border-gray-800 bg-gray-900/50 p-6 overflow-hidden transition-colors hover:border-yellow-400">
                    <div className="absolute -right-10 -top-10 text-gray-800 opacity-20 group-hover:opacity-100 group-hover:text-yellow-400/20 transition-all duration-500">
                        <Zap size={200} />
                    </div>
                    <h3 className="font-title text-3xl text-white mb-4 italic uppercase">Spider-Speed</h3>
                    <p className="font-body text-gray-400 leading-relaxed">
                        Optimisation des performances web. Core Web Vitals au vert et chargement instantané.
                    </p>
                    <div className="absolute bottom-4 left-4 font-mono text-xs text-yellow-400">#PERFORMANCE</div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
}