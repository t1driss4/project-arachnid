"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, MapPin, Linkedin, Github, AlertTriangle } from "lucide-react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("idle"); // idle, sending, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    
    // Simulation d'envoi
    setTimeout(() => {
      setFormStatus("success");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-spider-dark pt-20 relative overflow-hidden flex flex-col justify-center">
      
      {/* FOND : La Ville la nuit */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gray-900 opacity-50 z-0 clip-path-city" style={{ clipPath: "polygon(0% 100%, 5% 70%, 10% 85%, 15% 60%, 20% 80%, 25% 60%, 30% 85%, 35% 70%, 40% 90%, 45% 60%, 50% 80%, 55% 65%, 60% 85%, 65% 50%, 70% 90%, 75% 70%, 80% 90%, 85% 60%, 90% 80%, 95% 70%, 100% 100%)" }} />
      
      {/* FOND : Nuages animés (pour le signal) */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gray-900/50 to-transparent z-0 opacity-30" />

      {/* --- LE SPIDER-SIGNAL (Animation de Succès) --- */}
      <AnimatePresence>
        {formStatus === "success" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-spider-dark/90 backdrop-blur-sm"
          >
            {/* Le Faisceau Lumineux */}
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "150vh", opacity: 0.8 }}
                transition={{ duration: 1, type: "spring" }}
                className="absolute bottom-0 w-32 md:w-64 bg-gradient-to-t from-spider-red via-red-500/20 to-transparent blur-md"
            />
            
            {/* Le Logo projeté */}
            <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="relative z-10 text-center"
            >
                <div className="w-40 h-40 md:w-60 md:h-60 rounded-full border-4 border-spider-red bg-spider-red/20 flex items-center justify-center shadow-[0_0_100px_#ff003c] mx-auto mb-8">
                    <Send className="w-20 h-20 text-white" />
                </div>
                <h2 className="font-title text-6xl text-white uppercase italic">Signal Reçu</h2>
                <p className="font-body text-gray-300 mt-4 bg-black/50 p-2 inline-block">Je vous recontacte à la vitesse de l'éclair.</p>
                
                <button 
                    onClick={() => setFormStatus("idle")}
                    className="block mx-auto mt-8 px-6 py-2 border border-white/20 hover:bg-white hover:text-black transition-colors font-mono text-sm"
                >
                    REINITIALISER LE TERMINAL
                </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* --- CONTENU PRINCIPAL (Formulaire) --- */}
      <div className="max-w-6xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 mb-20">
        
        {/* COLONNE GAUCHE : INFOS */}
        <div className="flex flex-col justify-center">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
            >
                <h1 className="font-title text-7xl md:text-8xl text-white uppercase leading-none mb-6">
                    Appeler <br/> <span className="text-spider-red">Le Héros</span>
                </h1>
                
                <div className="space-y-8 mt-12">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-16 bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-spider-blue transition-colors">
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="font-title text-2xl text-gray-500 uppercase">Fréquence Secrète</h3>
                            <p className="font-body text-white text-xl">hello@spider.dev</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-16 bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-spider-red transition-colors">
                            <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h3 className="font-title text-2xl text-gray-500 uppercase">Base QG</h3>
                            <p className="font-body text-white text-xl">Queens, New York (Remote)</p>
                        </div>
                    </div>

                    {/* Socials */}
                    <div className="flex gap-4 mt-8">
                        <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="#" className="w-12 h-12 border border-white/20 flex items-center justify-center hover:bg-[#0077b5] hover:border-[#0077b5] transition-all">
                            <Linkedin className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* COLONNE DROITE : FORMULAIRE */}
        <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }} 
            className="bg-gray-900/80 backdrop-blur-md border-2 border-gray-800 p-8 md:p-12 relative"
        >
            {/* Décoration "Top Secret" */}
            <div className="absolute -top-3 -left-3 bg-yellow-400 text-black font-bold font-mono text-xs px-2 py-1 transform -rotate-3 border border-white">
                TOP SECRET
            </div>

            <h3 className="font-mono text-spider-blue mb-8 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                TERMINAL D'URGENCE
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="font-title text-xl text-white uppercase">Nom de code</label>
                    <input 
                        type="text" 
                        required
                        className="w-full bg-black border-b-2 border-gray-700 p-4 text-white focus:outline-none focus:border-spider-red transition-colors font-body placeholder:text-gray-700"
                        placeholder="Ex: J. Jonah Jameson"
                    />
                </div>

                <div className="space-y-2">
                    <label className="font-title text-xl text-white uppercase">Canal de retour (Email)</label>
                    <input 
                        type="email" 
                        required
                        className="w-full bg-black border-b-2 border-gray-700 p-4 text-white focus:outline-none focus:border-spider-blue transition-colors font-body placeholder:text-gray-700"
                        placeholder="contact@dailybugle.com"
                    />
                </div>

                <div className="space-y-2">
                    <label className="font-title text-xl text-white uppercase">Détails de la mission</label>
                    <textarea 
                        rows="4"
                        required
                        className="w-full bg-black border-b-2 border-gray-700 p-4 text-white focus:outline-none focus:border-yellow-400 transition-colors font-body placeholder:text-gray-700 resize-none"
                        placeholder="Nous avons besoin d'une refonte web..."
                    />
                </div>

                <button 
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="w-full bg-spider-red text-white font-title text-2xl uppercase py-4 hover:bg-white hover:text-black transition-colors relative overflow-hidden group mt-4"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        {formStatus === "sending" ? "Transmission..." : "Envoyer le Signal"} 
                        <Send className={`w-6 h-6 ${formStatus === "sending" ? "animate-ping" : ""}`} />
                    </span>
                </button>
            </form>
        </motion.div>

      </div>
    </div>
  );
}