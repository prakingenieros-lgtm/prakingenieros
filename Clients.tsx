"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function Clients() {
  return (
    <section id="nosotros" className="bg-white py-12 text-[#142d21] md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-[1.05fr_.95fr] md:px-8">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className="relative overflow-hidden rounded-[22px]">
          <img src="/estudio43.jpeg" alt="Proyecto de construcción acompañado por PRAK Ingenieros" loading="lazy" className="aspect-[1.18/1] w-full object-cover" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}>
          <p className="home-eyebrow"><span /> ¿Por qué elegir a PRAK?</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-.035em] md:text-[2.5rem]">Experiencia que garantiza resultados</h2>
          <p className="mt-5 text-sm leading-7 text-[#52635a]">Acompañamos proyectos del sector de la construcción y organizaciones que buscan integrar el cumplimiento ambiental y la sostenibilidad a sus procesos.</p>
          <ul className="mt-6 space-y-3 text-sm text-[#304a3b]">
            {["Conocimiento técnico", "Soluciones a la medida", "Compromiso real"].map(item => <li key={item} className="flex items-center gap-3"><Check size={17} className="text-[#168044]" />{item}</li>)}
          </ul>
          <Link href="/contacto" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#087b3c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#096b37]">Conoce más <ArrowRight size={16} /></Link>
        </motion.div>
      </div>
    </section>
  );
}
