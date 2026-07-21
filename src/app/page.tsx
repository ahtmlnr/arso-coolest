"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plane, Waves, Shield, MapPin, Building2, CheckCircle2, TrendingUp, Key } from "lucide-react";
import RetroGrid from "@/components/ui/retro-grid";
import ShimmerButton from "@/components/ui/shimmer-button";
import Marquee from "@/components/ui/marquee";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { MagicCard } from "@/components/ui/magic-card";
import LeadModal from "@/components/ui/lead-modal";

const REVIEWS = [
  {
    name: "Ahmet Y.",
    role: "Lüks Konut Uzmanı",
    body: "Arso Coolest'ın otel konsepti, yabancı yatırımcıya satış yaparken elimi çok güçlendirdi. Satış kapama sürem yarı yarıya düştü.",
  },
  {
    name: "Selin K.",
    role: "Emlak Broker'ı",
    body: "Projeyi portföyümüze aldığımız ilk hafta 3 satış gerçekleştirdik. Müşterilerin yüksek ROI beklentisini tam olarak karşılıyor.",
  },
  {
    name: "Caner T.",
    role: "Yatırım Danışmanı",
    body: "Havalimanına yakınlığı ve 5 yıldızlı tesis olanakları sayesinde yatırımcı ikna etmek çocuk oyuncağı. Çok prestijli bir proje.",
  },
  {
    name: "Merve D.",
    role: "Uluslararası Satış Md.",
    body: "Sonsuzluk havuzu ve lobi tasarımı müşteriyi ilk saniyede vuruyor. Arso kalitesi zaten kendini satıyor.",
  },
];

const ADVANTAGES = [
  {
    name: "17 Katlı Otel Konsepti",
    description: "Altıntaş'ın yeni ikonu. Yüksek katlı mimarisiyle yatırımcınıza prestijli bir yaşam vadedin.",
    href: "#",
    cta: "Detayları İncele",
    Icon: Building2,
    background: (
      <div className="absolute inset-0 bg-[url('/images/scraped/_69aadcfa882a2.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay transition-all duration-300 group-hover:opacity-60" />
    ),
  },
  {
    name: "Yüksek Amortisman",
    description: "Kısa sürede değerlenen bölge ve otel konseptli işletme modeliyle yatırımcınıza kazandırın.",
    href: "#",
    cta: "ROI Raporu İste",
    Icon: TrendingUp,
    background: <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-black" />,
  },
  {
    name: "Sonsuzluk Havuzu",
    description: "Çatı katında yer alan benzersiz havuz deneyimiyle projenin albenisini artırın.",
    href: "#",
    cta: "Görselleri İncele",
    Icon: Waves,
    background: (
      <div className="absolute inset-0 bg-[url('/images/scraped/_69aadbdf57a86.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay transition-all duration-300 group-hover:opacity-60" />
    ),
  },
];

export default function CoolestFunnel() {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-black overflow-hidden selection:bg-primary selection:text-white">
      <LeadModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} projectName="Arso Coolest" />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden border-b border-white/10">
        <RetroGrid className="opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black z-0" />
        
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 z-[-1] opacity-30 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/scraped/_69aadadd88ac5.jpg')" }}
        />

        <div className="z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto mb-6 flex h-16 w-32 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <Image src="/images/scraped/logo-ani.svg" alt="Arso Logo" width={80} height={30} className="invert brightness-0" />
            </div>
            
            <h1 className="pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-center text-5xl font-bold leading-tight tracking-tighter text-transparent sm:text-7xl">
              Portföyünüze Değer Katacak <br />
              <span className="text-primary">En Prestijli Proje</span>
            </h1>
            
            <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-400 sm:text-xl">
              Altıntaş'ın yeni ikonu 17 katlı <strong>Coolest</strong> ile yatırımcı müşterilerinizi yüksek ROI ve 5 yıldızlı otel konseptiyle anında ikna edin.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ShimmerButton onClick={() => setModalOpen(true)} className="w-full sm:w-auto text-lg font-semibold" shimmerColor="#d4af37">
                Satış Kitini & Fiyatları İndir
              </ShimmerButton>
              <button 
                onClick={() => document.getElementById('advantages')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto rounded-full border border-white/20 bg-transparent px-8 py-3 text-white transition-colors hover:bg-white/10 font-medium"
              >
                Projeyi İncele
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS (MARQUEE) */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 mb-10 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Meslektaşlarınız Ne Diyor?</h2>
          <p className="text-neutral-400">Arso projelerini portföyüne ekleyen danışmanların yorumları.</p>
        </div>
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:20s]">
            {REVIEWS.map((review, i) => (
              <div
                key={i}
                className="relative w-80 cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-colors"
              >
                <div className="flex flex-row items-center gap-2 mb-4">
                  <div className="flex flex-col">
                    <figcaption className="text-sm font-medium text-white">
                      {review.name}
                    </figcaption>
                    <p className="text-xs font-medium text-primary">{review.role}</p>
                  </div>
                </div>
                <blockquote className="text-sm text-neutral-300 leading-relaxed">
                  "{review.body}"
                </blockquote>
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black dark:from-black"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black dark:from-black"></div>
        </div>
      </section>

      {/* ADVANTAGES (BENTO GRID) */}
      <section id="advantages" className="py-24 bg-neutral-950 relative">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Neden Coolest'ı Satmalısınız?</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Müşterilerinize sıradan bir ev değil, eşsiz bir yaşam konsepti sunun.
            </p>
          </div>
          
          <BentoGrid className="max-w-5xl mx-auto">
            {ADVANTAGES.map((feature, idx) => (
              <BentoCard key={idx} {...feature} className={idx === 0 ? "md:col-span-2" : "md:col-span-1"} />
            ))}
          </BentoGrid>
          
          <div className="mt-16 text-center">
            <ShimmerButton onClick={() => setModalOpen(true)} className="mx-auto" shimmerColor="#d4af37">
              Tüm Ayrıcalıkları Göster
            </ShimmerButton>
          </div>
        </div>
      </section>

      {/* LOCATION & HIGHLIGHTS */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">Yatırımcının En Çok Sorduğu Soru: <span className="text-primary">Lokasyon</span></h2>
                <p className="text-lg text-neutral-400">
                  Antalya'nın yeni parlayan yıldızı Altıntaş'ta, havalimanına sadece dakikalar mesafede. Yabancı yatırımcının ilk tercihi.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MagicCard className="p-6 flex flex-col items-center text-center justify-center bg-white/5">
                  <Plane className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-bold text-xl">4.5 Km</h4>
                  <p className="text-neutral-400 text-sm">Havalimanı</p>
                </MagicCard>
                <MagicCard className="p-6 flex flex-col items-center text-center justify-center bg-white/5">
                  <Waves className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-bold text-xl">8 Km</h4>
                  <p className="text-neutral-400 text-sm">Lara Plajı & Oteller</p>
                </MagicCard>
                <MagicCard className="p-6 flex flex-col items-center text-center justify-center bg-white/5">
                  <MapPin className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-bold text-xl">6 Km</h4>
                  <p className="text-neutral-400 text-sm">Şehir Merkezi</p>
                </MagicCard>
                <MagicCard className="p-6 flex flex-col items-center text-center justify-center bg-white/5">
                  <Shield className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-bold text-xl">%100</h4>
                  <p className="text-neutral-400 text-sm">Güvenli Kazanç</p>
                </MagicCard>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10"
            >
              <Image 
                src="/images/scraped/_69aadb04e52f4.jpg" 
                alt="Coolest Location" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PAYMENT & BOTTOM CTA */}
      <section className="py-32 bg-neutral-950 relative overflow-hidden border-t border-primary/20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Key className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Müşterinize En Uygun Ödeme Planını Sunun
          </h2>
          <p className="text-xl text-neutral-300 max-w-2xl mx-auto mb-10">
            Arso İnşaat güvencesiyle müşterilerinize esnek ödeme seçenekleri ve yüksek yatırım getirisi sunarak portföyünüzü hızla nakde çevirin. Acentelere özel komisyon oranlarımızı öğrenmek için şimdi bizimle iletişime geçin.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <ShimmerButton onClick={() => setModalOpen(true)} className="text-lg px-10 py-4" shimmerColor="#d4af37">
              Bize Yönlendirin, Birlikte Kazanalım
            </ShimmerButton>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-neutral-500">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Yüksek Acente Komisyonu</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Özel Sunum Desteği</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> VIP Müşteri Ağırlama</span>
          </div>
        </div>
      </section>
      
      <footer className="py-8 bg-black border-t border-white/5 text-center text-sm text-neutral-600">
        <p>2026 © Arso Tüm Hakları Saklıdır. Kurumsal Satış Ortaklığı Platformu.</p>
      </footer>
    </main>
  );
}
