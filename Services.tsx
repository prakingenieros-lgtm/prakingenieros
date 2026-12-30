"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Recycle, Leaf, Building2, BarChart3 } from "lucide-react";

const lines = [
  { title: "Gestión Ambiental", href: "/servicios/plan-gestion-rcd", icon: Recycle },
  { title: "Construcción Sostenible", href: "/servicios/certificacion-edge", icon: Building2 },
  { title: "Consultoría Ambiental", href: "/servicios/consultoria-ambiental", icon: Leaf },
  { title: "Informes de Sostenibilidad GRI", href: "/servicios/informes-sostenibilidad-gri", icon: BarChart3 },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-20 text-[#142d21] md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[.9fr_1.1fr] md:items-center md:px-8">
        <div>
          <p className="home-eyebrow"><span /> Nuestros servicios</p>
          <h2 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-[-.035em] md:text-[2.65rem]">Soluciones integrales para cada necesidad</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#52635a]">Ofrecemos un portafolio completo de servicios para acompañar tus proyectos en todas sus etapas.</p>
          <Link href="/servicios/plan-gestion-rcd" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#126b39] hover:gap-3">Conoce nuestros servicios <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {lines.map(({ title, href, icon: Icon }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: i * .07 }}>
              <Link href={href} className="group flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-[#edf1ee] bg-[#f8faf8] px-4 py-6 text-center transition hover:-translate-y-1 hover:border-[#c8dfcf] hover:bg-[#f1f7f3] hover:shadow-md md:min-h-[175px]">
                <Icon size={31} strokeWidth={1.6} className="mb-4 text-[#126b39] transition group-hover:scale-110" />
                <span className="max-w-[170px] text-sm font-semibold leading-snug text-[#193729]">{title}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
