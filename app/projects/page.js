"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, Zap, Fingerprint } from "lucide-react";
import { useRef } from "react";

// --- DONNÉES DES MISSIONS ---
const missions = [
  {
    id: "001",
    title: "NEON_ECOMMERCE",
    subtitle: "La Boutique Symbiote",
    tech: ["Next.js", "Stripe", "Zustand"],
    color: "from-spider-red to-purple-600",
    description: "Plateforme ultra-rapide avec transitions de pages fluides et panier persistant."
  },
  {
    id: "002",
    title: "DASHBOARD_2099",
    subtitle: "Interface de surveillance",
    tech: ["React", "D3.js", "Tailwind"],
    color: "from-spider-blue to-emerald-400",
    description: "Visualisation de données en temps réel pour le suivi des anomalies réseaux."
  },
  {
    id: "003",
    title: "AI_ORACLE",
    subtitle: "Assistant Personnel",
    tech: ["OpenAI", "Node.js", "Redis"],
    color: "from-yellow-400 to-orange-500",
    description: "Chatbot intelligent capable d'analyser le code et de proposer des refactorisations."
  }
];

// --- COMPOSANT CARTE GLITCH (Le cœur de l'effet) ---
function GlitchCard({ mission }) {
  const ref = useRef(null);

  // Gestion de la souris pour l'effet 3D (Tilt)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    x.set(clientX - left - width / 2);
    y.set(clientY - top - height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  // Rotation basée sur la position de la souris
  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-[500px] w-full cursor-none perspective-1000 group"
    >
      {/* COUCHE 1 : L'OMBRE GLITCH (Rouge) - Apparaît au survol */}
      <div 
        className="absolute inset-0 rounded-xl bg-spider-red opacity-0 group-hover:opacity-70 group-hover:translate-x-2 group-hover:translate-y-1 transition-all duration-100 mix-blend-screen" 
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }}
      />
      
      {/* COUCHE 2 : L'OMBRE GLITCH (Bleu) - Apparaît au survol */}
      <div 
        className="absolute inset-0 rounded-xl bg-spider-blue opacity-0 group-hover:opacity-70 group-hover:-translate-x-2 group-hover:-translate-y-1 transition-all duration-100 mix-blend-screen"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }} 
      />

      {/* COUCHE 3 : LA CARTE PRINCIPALE */}
      <div 
        className="absolute inset-0 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col shadow-2xl transition-colors group-hover:border-white"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }}
      >
        
        {/* HEADER IMAGE (Abstrait) */}
        <div className={`h-1/2 bg-gradient-to-br ${mission.color} relative overflow-hidden p-6`}>
            {/* Texture Halftone */}
            <div className="absolute inset-0 bg-halftone opacity-30" />
            
            {/* Numéro d'issue */}
            <div className="absolute top-4 right-4 bg-black text-white font-title text-2xl px-2 py-1 rotate-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                #{mission.id}
            </div>

            {/* Titre Glitchy dans l'image */}
            <h2 className="absolute bottom-4 left-4 font-title text-5xl text-transparent stroke-white stroke-2 uppercase italic opacity-50 group-hover:opacity-100 transition-opacity" style={{ WebkitTextStroke: "1px white" }}>
                {mission.title.split('_')[0]}
            </h2>
        </div>

        {/* CORPS DE LA CARTE */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-spider-dark relative">
            {/* Lignes de scan décoratives */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />

            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Fingerprint className="w-4 h-4 text-spider-blue" />
                    <span className="font-mono text-xs text-spider-blue tracking-widest uppercase">{mission.subtitle}</span>
                </div>
                
                <p className="text-gray-400 font-body text-sm leading-relaxed mb-6">
                    {mission.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                    {mission.tech.map(t => (
                        <span key={t} className="px-2 py-1 bg-gray-800 border border-gray-700 text-xs font-mono text-gray-300 uppercase">
                            {t}
                        </span>
                    ))}
                </div>
            </div>

            {/* FOOTER ACTIONS */}
            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-800">
                <button className="flex-1 bg-white text-black font-title uppercase py-2 hover:bg-spider-red hover:text-white transition-colors flex items-center justify-center gap-2 group/btn">
                    <ExternalLink className="w-4 h-4" /> 
                    <span className="group-hover/btn:hidden">VISITER</span>
                    <span className="hidden group-hover/btn:inline animate-pulse">ACCÈS...</span>
                </button>
                <button className="p-2 border border-white/20 hover:border-spider-blue hover:text-spider-blue transition-colors">
                    <Github className="w-5 h-5" />
                </button>
            </div>
        </div>

      </div>
    </motion.div>
  );
}

// --- PAGE PRINCIPALE ---
export default function Projects() {
  return (
    <div className="min-h-screen bg-spider-dark pt-20 pb-24 px-6 relative overflow-hidden">
      
      {/* Fond décoratif (Toile Géante) */}
      <svg className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20 z-0">
        <circle cx="0" cy="0" r="500" fill="none" stroke="#222" strokeWidth="1" />
        <circle cx="0" cy="0" r="800" fill="none" stroke="#222" strokeWidth="1" />
        <circle cx="0" cy="0" r="1100" fill="none" stroke="#222" strokeWidth="1" />
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="#222" strokeWidth="1" />
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* EN-TÊTE DU DOSSIER */}
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between border-b-4 border-white pb-6">
            <div>
                <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="flex items-center gap-2 text-spider-red mb-2"
                >
                    <Zap className="w-6 h-6 animate-pulse" />
                    <span className="font-mono tracking-widest uppercase">Classified Files</span>
                </motion.div>
                <h1 className="font-title text-7xl md:text-8xl uppercase text-white leading-none mix-blend-difference">
                    Archives <br/><span className="text-spider-blue text-stroke-white">Multivers</span>
                </h1>
            </div>
            <div className="mt-6 md:mt-0 text-right">
                <p className="font-body text-gray-400 max-w-sm">
                    Collection de projets récupérés dans différentes dimensions. 
                    Manipulez avec précaution : risque d'instabilité quantique.
                </p>
            </div>
        </div>

        {/* GRILLE DES PROJETS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {missions.map((mission, index) => (
                <motion.div
                    key={mission.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                >
                    <GlitchCard mission={mission} />
                </motion.div>
            ))}
        </div>

      </div>
    </div>
  );
}