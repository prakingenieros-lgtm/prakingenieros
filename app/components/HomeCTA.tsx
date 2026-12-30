import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
export default function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0b2c1d] py-16 text-white md:py-20">
      <div className="absolute inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: "url('/prak-hero-daylight.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062216]/95 via-[#0b2c1d]/85 to-[#0b2c1d]/55" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="max-w-2xl"><p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.16em] text-[#a8e4b9]"><span className="h-[2px] w-8 bg-[#39a966]" /> Hablemos de tu proyecto</p><h2 className="text-3xl font-bold leading-tight tracking-[-.035em] md:text-5xl">Juntos por un desarrollo más sostenible</h2><p className="mt-4 text-sm leading-6 text-white/80">Contáctanos y descubre cómo podemos ayudarte.</p>
          <Link href="https://wa.me/573023490488" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#07813f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#07934a]"><MessageCircle size={17} /> Escríbenos por WhatsApp <ArrowRight size={16} /></Link>
        </div>
        <div className="hidden border-l border-white/40 pl-10 md:block"><img src="/logomain.png" alt="PRAK Ingenieros" className="w-44 brightness-0 invert" /></div>
      </div>
    </section>
  );
}
