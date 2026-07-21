"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import ShimmerButton from "./shimmer-button";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
}

export default function LeadModal({ isOpen, onClose, projectName }: LeadModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 3000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 p-6 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-neutral-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="mb-4 rounded-full bg-green-500/20 p-3 text-green-500">
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Talebiniz Alındı!</h3>
                <p className="mt-2 text-neutral-400">
                  Satış kitimiz ve size özel oranlar en kısa sürede iletilecektir.
                </p>
              </div>
            ) : (
              <div>
                <h2 className="mb-2 text-2xl font-bold text-white">
                  {projectName} Fırsatlarını Keşfedin
                </h2>
                <p className="mb-6 text-sm text-neutral-400">
                  Emlak danışmanlarına özel komisyon oranları ve dijital sunum dosyasını almak için formu doldurun.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-300">
                      Ad Soyad
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full rounded-lg border border-white/10 bg-black/50 p-3 text-white placeholder-neutral-500 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder="Adınız Soyadınız"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-300">
                      Telefon Numarası
                    </label>
                    <input
                      required
                      type="tel"
                      className="w-full rounded-lg border border-white/10 bg-black/50 p-3 text-white placeholder-neutral-500 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder="05XX XXX XX XX"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-300">
                      E-posta Adresi
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full rounded-lg border border-white/10 bg-black/50 p-3 text-white placeholder-neutral-500 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder="ornek@email.com"
                    />
                  </div>
                  <ShimmerButton type="submit" className="w-full mt-4" shimmerColor="#d4af37">
                    Sunum Dosyasını Gönder
                  </ShimmerButton>
                </form>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
