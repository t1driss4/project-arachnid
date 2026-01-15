"use client";

import { motion } from "framer-motion";
import { User, Terminal, Cpu, Shield, Zap } from "lucide-react";

// --- L'HISTOIRE (Chapitres) ---
const storyPanels = [
  {
    year: "LE COMMENCEMENT",
    title: "L'Incident Radioactif",
    desc: "Tout a commencé par une simple ligne de HTML. J'ai été mordu par la curiosité. Soudain, le monde est devenu un code source que je pouvais modifier.",
    color: "border-spider-red",
    icon: User,
    align: "col-span-1 md:col-span-2 bg-gray-900", // Grande case
  },
  {
    year: "L'ENTRAÎNEMENT",
    title: "Maîtrise de la Toile",
    desc: "Des nuits blanches à tisser des algorithmes. Apprentissage du JavaScript, le langage qui relie tout. Premières chutes, premières victoires.",
    color: "border-spider-blue",
    icon: Terminal,
    align: "col-span-1 bg-spider-dark", // Petite case sombre
  },
  {
    year: "AUJOURD'HUI",
    title: "Protecteur du Code",
    desc: "Désormais, je patrouille sur le web, traquant les bugs et optimisant les performances. Ma mission : rendre le web plus rapide, plus sûr et plus beau.",
    color: "border-yellow-400",
    icon: Shield,
    align: "col-span-1 md:col-span-3 bg-gradient-to-r from-gray-900 to-spider-dark", // Case panoramique
  },
];

// --- LES POUVOIRS (Compétences) ---
const powers = [
  { name: "Frontend Agility (React/Next)", level: 95, color: "bg-spider-red" },
  { name: "Backend Strength (Node)", level: 80, color: "bg-spider-blue" },
  { name: "UI/UX Sense", level: 85, color: "bg-yellow-400" },
  { name: "Clean Code Discipline", level: 90, color: "bg-white" },
];

export default function OriginStory() {
  return (
    <div className="min-h-screen bg-spider-dark pt-20 pb-24 px-6 relative overflow-hidden">
      
      {/* Texture de fond BD */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* EN-TÊTE : ORIGIN STORY */}
        <div className="text-center mb-20 relative">
            <motion.h1 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="font-title text-8xl md:text-9xl text-white uppercase tracking-tighter"
            >
                Origin <span className="text-stroke-red text-transparent" style={{ WebkitTextStroke: "2px #ff003c" }}>Story</span>
            </motion.h1>
            {/* Bulle de narration jaune */}
            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -top-6 right-0 md:right-20 bg-yellow-400 text-black p-4 max-w-xs font-title uppercase transform rotate-3 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hidden md:block"
            >
                "Qui se cache derrière le masque ?"
            </motion.div>
        </div>

        {/* SECTION 1 : LA PLANCHE DE BD (Timeline) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {storyPanels.map((panel, index) => {
                const Icon = panel.icon;
                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.2 }}
                        viewport={{ once: true }}
                        className={`relative p-8 border-4 ${panel.color} ${panel.align} shadow-2xl overflow-hidden group`}
                    >
                        {/* Ombre portée typique des comics */}
                        <div className="absolute inset-0 bg-halftone opacity-10" />
                        
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <span className={`font-mono text-xs px-2 py-1 text-black font-bold uppercase ${panel.color.replace('border', 'bg')}`}>
                                    {panel.year}
                                </span>
                                <Icon className="w-8 h-8 text-white opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>
                            
                            <h2 className="font-title text-4xl text-white mb-4 uppercase italic">
                                {panel.title}
                            </h2>
                            <p className="font-body text-gray-300 text-lg leading-relaxed">
                                {panel.desc}
                            </p>
                        </div>

                        {/* Effet au survol : Zoom léger */}
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity" />
                    </motion.div>
                )
            })}
        </div>

        {/* SECTION 2 : JAUGE DE POUVOIRS */}
        <div className="bg-gray-900 border-2 border-gray-800 p-8 md:p-12 relative overflow-hidden">
            {/* Décoration "Warning" */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-spider-red via-yellow-400 to-spider-blue" />
            
            <div className="flex flex-col md:flex-row gap-12 relative z-10">
                
                {/* Avatar / Stats */}
                <div className="md:w-1/3 text-center md:text-left">
                    <h2 className="font-title text-5xl text-white uppercase mb-2">Power <br/>Levels</h2>
                    <p className="font-body text-gray-500 mb-6">Analyse biométrique du costume.</p>
                    <Cpu className="w-24 h-24 text-gray-800 mx-auto md:mx-0 animate-pulse" />
                </div>

                {/* Barres de progression */}
                <div className="md:w-2/3 space-y-8">
                    {powers.map((power, index) => (
                        <div key={index}>
                            <div className="flex justify-between mb-2 font-title uppercase text-xl text-white">
                                <span>{power.name}</span>
                                <span className="text-spider-blue">{power.level}%</span>
                            </div>
                            <div className="h-4 w-full bg-black border border-gray-700 skew-x-[-12deg] p-0.5">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${power.level}%` }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    viewport={{ once: true }}
                                    className={`h-full ${power.color} shadow-[0_0_15px_currentColor]`}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}