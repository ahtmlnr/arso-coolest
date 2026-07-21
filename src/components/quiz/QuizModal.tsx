"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: "Coolest" | "Eternia";
}

const QUESTIONS = [
  {
    id: 1,
    title: "Müşteri portföyünüz daha çok hangi amaca yönelik arayışta?",
    options: ["Oturum", "Yüksek Kira Getirisi", "Vatandaşlık"],
  },
  {
    id: 2,
    title: "Altıntaş bölgesindeki projeleri müşterilerinize sunarken en çok neye dikkat edersiniz?",
    options: ["İnşaat Kalitesi", "Teslim Süresi", "Zengin Sosyal Donatılar"],
  },
  {
    id: 3,
    title: "Müşterilerinizin ortalama bütçe aralığı nedir?",
    options: ["$150,000 - $250,000", "$250,000 - $500,000", "$500,000+"],
  },
];

export function QuizModal({ isOpen, onClose, projectName }: QuizModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleOptionSelect = (option: string) => {
    setAnswers((prev) => ({ ...prev, [step]: option }));
    setTimeout(() => {
      if (step < QUESTIONS.length) {
        setStep(step + 1);
      }
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-[#111] border border-[#333] rounded-2xl p-6 md:p-10 w-full max-w-2xl relative overflow-hidden shadow-2xl shadow-black/50"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Progress Bar */}
            {!isSuccess && (
              <div className="w-full bg-[#222] h-1.5 rounded-full mb-8 overflow-hidden">
                <motion.div
                  className="h-full bg-[var(--primary)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / (QUESTIONS.length + 1)) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white mb-4">Talebiniz Alındı!</h2>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Proje uzmanlarımız en kısa sürede size özel sunum ve fiyat avantajlarıyla iletişime geçecektir.
                  </p>
                  <Button onClick={onClose} variant="primary">
                    Ana Sayfaya Dön
                  </Button>
                </motion.div>
              ) : step < QUESTIONS.length ? (
                <motion.div
                  key={`question-${step}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="py-4"
                >
                  <span className="text-[var(--primary)] text-sm font-semibold tracking-wider uppercase mb-2 block">
                    Soru {step + 1} / {QUESTIONS.length}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                    {QUESTIONS[step].title}
                  </h2>
                  <div className="space-y-4">
                    {QUESTIONS[step].options.map((option, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOptionSelect(option)}
                        className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                          answers[step] === option
                            ? "border-[var(--primary)] bg-[var(--primary)]/10 text-white"
                            : "border-[#333] hover:border-[#555] text-gray-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg">{option}</span>
                          {answers[step] === option && (
                            <ArrowRight className="w-5 h-5 text-[var(--primary)]" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="py-4"
                >
                  <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                      Son Bir Adım!
                    </h2>
                    <p className="text-gray-400">
                      Özel fiyatlandırma ve detaylı sunum dosyasını gönderebilmemiz için lütfen bilgilerinizi girin.
                    </p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400 pl-1">Ad Soyad</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-[#222] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                          placeholder="Örn: Ahmet Yılmaz"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-gray-400 pl-1">Ajans Adı</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-[#222] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                          placeholder="Örn: Remax Yıldız"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400 pl-1">Telefon</label>
                      <input
                        required
                        type="tel"
                        className="w-full bg-[#222] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                        placeholder="0 (5XX) XXX XX XX"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400 pl-1">E-posta</label>
                      <input
                        required
                        type="email"
                        className="w-full bg-[#222] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                        placeholder="ornek@email.com"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 h-14 text-lg"
                    >
                      {isSubmitting ? "Gönderiliyor..." : "Kataloğu ve Fiyatları Gönder"}
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
