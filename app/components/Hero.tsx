"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return <section id="inicio" className="relative flex min-h-[760px] h-[100svh] max-h-[1040px] items-end overflow-hidden bg-[#17271f] text-[#f7f4eb]">
    <motion.div className="absolute inset-0 bg-cover bg-[center_58%]" style={{backgroundImage:"url('/prak-hero-golden-hour.png')"}} initial={{scale:1.08}} animate={{scale:1}} transition={{duration:2.2,ease:[.2,.65,.3,1]}} />
    <div className="absolute inset-0 bg-gradient-to-r from-[#14251f]/90 via-[#14251f]/62 to-[#14251f]/10"/><div className="absolute inset-0 bg-gradient-to-t from-[#14251f]/75 via-transparent to-[#14251f]/15"/>
    <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-36 md:px-8 md:pb-28 lg:pb-32">
      <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.8}} className="mb-7 flex items-center gap-4"><span className="h-px w-12 bg-[#c9ad69]"/><span className="text-[10px] font-semibold uppercase tracking-[.32em] text-[#e0c77e]">PRAK Ingenieros · Colombia</span></motion.div>
      <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.45,duration:.9}} className="max-w-[850px] font-serif text-[clamp(3rem,7vw,6.4rem)] leading-[.98] tracking-[-.045em]">Soluciones que construyen <em className="font-normal text-[#d6bd7b]">un futuro más sostenible.</em></motion.h1>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.8,duration:.7}} className="mt-9 flex max-w-2xl flex-col gap-7 md:flex-row md:items-end md:justify-between"><p className="max-w-md text-sm leading-7 text-white/80 md:text-base">Acompañamos a empresas y proyectos en la gestión ambiental, la construcción sostenible y el desarrollo de estrategias de sostenibilidad.</p><Link href="/#servicios" className="group inline-flex w-fit items-center gap-4 border-b border-[#d6bd7b] pb-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#f5e7bd]">Conoce lo que hacemos <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></Link></motion.div>
      <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] uppercase tracking-[.25em] text-white/65 md:flex"><span>Desliza para explorar</span><ArrowDown size={14}/></div>
    </div>
  </section>;
}
