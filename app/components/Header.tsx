"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

const services = [
  ["Gestión de RCD y PIN ambiental", "/servicios/plan-gestion-rcd"],
  ["PIN Ambiental", "/servicios/pin-ambiental"],
  ["Asesoría al sector construcción", "/servicios/asesoria-construccion"],
  ["Consultoría ambiental", "/servicios/consultoria-ambiental"],
  ["Certificación EDGE", "/servicios/certificacion-edge"],
  ["Informes de sostenibilidad GRI", "/servicios/informes-sostenibilidad-gri"],
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setMobileOpen(false); setServicesOpen(false); }, [pathname]);

  const homeLink = (hash: string) => pathname === "/" ? hash : `/${hash}`;
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || pathname !== "/" ? "bg-[#f5f3ec]/95 text-[#203b32] shadow-[0_8px_30px_rgba(18,35,27,.08)] backdrop-blur-xl" : "bg-gradient-to-b from-[#14251f]/55 to-transparent text-white"}`}>
    <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
      <Link href="/" aria-label="PRAK Ingenieros, inicio" className="shrink-0"><img src="/logomain.png" alt="PRAK Ingenieros" className={`w-auto transition-all duration-300 ${scrolled || pathname !== "/" ? "h-10" : "h-11 brightness-0 invert"}`} /></Link>
      <nav className="hidden items-center gap-8 lg:flex">
        <Link className="nav-link" href="/">Inicio</Link>
        <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button className="nav-link flex items-center gap-1.5" onClick={() => setServicesOpen(v => !v)} aria-expanded={servicesOpen}>Servicios <ChevronDown size={15} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} /></button>
          <AnimatePresence>{servicesOpen && <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} transition={{duration:.18}} className="absolute left-1/2 top-full mt-4 w-[330px] -translate-x-1/2 rounded-sm border border-[#d9d5c8] bg-[#f7f5ef] p-3 text-[#203b32] shadow-2xl">
            {services.map(([label, href]) => <Link key={href} href={href} className="group flex items-center justify-between px-4 py-3 text-sm hover:bg-[#eae7dc]"><span>{label}</span><ArrowUpRight size={15} className="opacity-0 transition group-hover:opacity-100" /></Link>)}
          </motion.div>}</AnimatePresence>
        </div>
        <Link className="nav-link" href={homeLink("#nosotros")}>Nosotros</Link>
        <Link className="nav-link" href={homeLink("#proyectos")}>Proyectos</Link>
        <Link className="nav-link" href={homeLink("#contacto")}>Contacto</Link>
        <Link href="/contacto" className="border border-current px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[.18em] transition hover:bg-[#c6a85c] hover:border-[#c6a85c] hover:text-[#203b32]">Hablemos</Link>
      </nav>
      <button className="p-2 lg:hidden" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{mobileOpen && <motion.nav initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-current/10 bg-[#f5f3ec] px-6 pb-6 pt-3 text-[#203b32] lg:hidden">
      <Link href="/" className="mobile-link">Inicio</Link><button onClick={() => setServicesOpen(v => !v)} className="mobile-link flex w-full items-center justify-between">Servicios <ChevronDown size={16}/></button>
      {servicesOpen && <div className="ml-4 border-l border-[#c6a85c] pl-4">{services.map(([label,href]) => <Link key={href} href={href} className="block py-2 text-sm text-[#52645a]">{label}</Link>)}</div>}
      <Link href="/#nosotros" className="mobile-link">Nosotros</Link><Link href="/#proyectos" className="mobile-link">Proyectos</Link><Link href="/contacto" className="mobile-link">Contacto</Link>
    </motion.nav>}</AnimatePresence>
    <style jsx>{`.nav-link{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;transition:opacity .2s}.nav-link:hover{opacity:.7}.mobile-link{display:block;padding:12px 0;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}`}</style>
  </header>;
}
