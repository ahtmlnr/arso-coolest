"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { QuizModal } from "@/components/quiz/QuizModal";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  projectName: "Coolest" | "Eternia";
  title: string;
  subtitle: string;
  backgroundImageUrl: string;
}

export function HeroSection({ projectName, title, subtitle, backgroundImageUrl }: HeroSectionProps) {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
        style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050505]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center mt-20 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] font-medium tracking-widest uppercase text-sm mb-6">
            Arso İnşaat - {projectName}
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 drop-shadow-2xl">
            {title}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              onClick={() => setIsQuizOpen(true)}
              className="w-full sm:w-auto group text-lg shadow-[0_0_30px_-5px_var(--primary)]"
            >
              Fırsatları Keşfet
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="w-full sm:w-auto text-lg backdrop-blur-sm bg-black/30"
              onClick={() => {
                document.getElementById("details")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Projeyi İncele
            </Button>
          </div>
        </motion.div>

        {/* Floating elements or indicators can go here */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-sm text-gray-500 uppercase tracking-widest">Aşağı Kaydır</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-[1px] h-12 bg-gradient-to-b from-[var(--primary)] to-transparent"
          />
        </motion.div>
      </div>

      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        projectName={projectName} 
      />
    </section>
  );
}
