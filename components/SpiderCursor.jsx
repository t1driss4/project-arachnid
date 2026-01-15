"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function SpiderCursor() {
  // Position brute de la souris (Le Viseur)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Position fluide avec ressort (Le Lanceur)
  const springConfig = { damping: 25, stiffness: 150 }; // Physique du ressort
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // État pour savoir si on survole un lien (pour grossir le curseur)
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    // Détection des éléments clicables pour changer l'état
    const handleMouseOver = (e) => {
      if (e.target.tagName === "A" || e.target.tagName === "BUTTON" || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block mix-blend-difference">
      
      {/* 1. LA TOILE (Ligne SVG dynamique) */}
      <svg className="absolute inset-0 h-full w-full">
        <motion.line
          x1={mouseX}
          y1={mouseY}
          x2={springX}
          y2={springY}
          stroke="white"
          strokeWidth={isHovering ? 4 : 2} // La toile épaissit si on survole un lien
          strokeOpacity={0.5}
        />
      </svg>

      {/* 2. LE VISEUR (Point rouge instantané) */}
      <motion.div
        className="absolute h-4 w-4 rounded-full bg-spider-red shadow-[0_0_10px_#ff003c]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
            scale: isHovering ? 0.5 : 1, // Devient plus petit et précis quand on survole
        }}
      />

      {/* 3. LE LANCEUR (Cercle bleu retardé) */}
      <motion.div
        className="absolute rounded-full border-2 border-spider-blue backdrop-blur-sm"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          height: isHovering ? 60 : 32, // S'agrandit pour "locker" la cible
          width: isHovering ? 60 : 32,
          opacity: isHovering ? 1 : 0.8,
          borderColor: isHovering ? "#ff003c" : "#00f3ff" // Passe au rouge (mode attaque) sur un lien
        }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        {/* Petit effet tech à l'intérieur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full opacity-50" />
      </motion.div>
    </div>
  );
}