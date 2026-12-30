"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="home-hero relative flex min-h-[690px] h-[88svh] max-h-[900px] items-center overflow-hidden bg-[#102d20] text-white">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/prak-hero-daylight.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071f15]/85 via-[#0b2b1c]/55 to-[#0b2b1c]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071f15]/55 via-transparent to-[#071f15]/10" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-28 md:px-8 lg:pt-32">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.16em] text-white md:text-xs">
            <span className="h-[2px] w-10 bg-[#31a65d]" /> Consultoría ambiental y construcción sostenible
          </p>
          <h1 className="max-w-[900px] text-[clamp(2.8rem,6.4vw,5.7rem)] font-extrabold leading-[1.02] tracking-[-.045em]">
            Construimos soluciones para un <span className="text-[#a8e4b9]">futuro sostenible.</span>
          </h1>
          <p className="mt-7 max-w-[570px] text-base leading-7 text-white/90 md:text-lg">
            Acompañamos a empresas y proyectos con experiencia técnica y compromiso ambiental.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="https://wa.me/573023490488" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-[#087b3c] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#096b37]">
              <MessageCircle size={18} /> Hablemos por WhatsApp <ArrowRight size={16} />
            </Link>
            <Link href="#servicios" className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#b5e9c3]">
              Descubre más <ArrowDown size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 h-10 w-full bg-white" style={{ clipPath: "polygon(0 45%, 100% 100%, 100% 100%, 0 100%)" }} />
    </section>
  );
}
