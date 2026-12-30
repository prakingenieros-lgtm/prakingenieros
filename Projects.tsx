"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
const projects = [
  { name: "Edificio E43", client: "Madoc IN & Co SAS", image: "/estudio43.jpeg" },
  { name: "Living Factory", client: "Madoc IN & Co SAS", image: "/living%20factory.jpeg" },
  { name: "VITA 144", client: "Promotora Quadriga", image: "/vita144.jpeg" },
];
export default function Projects() {
  return (
    <section id="proyectos" className="bg-white py-20 text-[#142d21] md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><p className="home-eyebrow"><span /> Nuestros proyectos</p><h2 className="mt-4 text-3xl font-bold tracking-[-.035em] md:text-[2.6rem]">Proyectos que inspiran</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[#52635a]">Conoce algunos de nuestros proyectos y el impacto positivo que generamos.</p></div>
          <Link href="/contacto" className="inline-flex items-center gap-2 pb-1 text-sm font-bold text-[#126b39]">Hablemos de tu proyecto <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => <motion.article key={project.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: i * .08 }} className="group overflow-hidden rounded-xl border border-[#edf1ee] bg-white">
            <div className="overflow-hidden"><img src={project.image} alt={`${project.name} — ${project.client}`} loading="lazy" className="aspect-[1.42/1] w-full object-cover transition duration-700 group-hover:scale-[1.04]" /></div>
            <div className="px-5 py-4"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#168044]">{project.client}</p><h3 className="mt-2 text-lg font-bold text-[#193729]">{project.name}</h3></div>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}
