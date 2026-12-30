"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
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
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => { setMobileOpen(false); setServicesOpen(false); }, [pathname]);
  const solid = scrolled || pathname !== "/";
  return <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-white/95 text-[#183728] shadow-[0_3px_18px_rgba(15,45,28,.08)] backdrop-blur-md" : "bg-gradient-to-b from-black/35 to-transparent text-white"}`}>
    <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 md:px-8">
      <Link href="/" aria-label="PRAK Ingenieros, inicio" className="shrink-0"><img src="/logomain.png" alt="PRAK Ingenieros" className={`w-auto transition-all duration-300 ${solid ? "h-10" : "h-11 brightness-0 invert"}`} /></Link>
      <nav className="hidden items-center gap-6 lg:flex">
        <Link className="home-nav-link" href="/">Inicio</Link>
        <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button className="home-nav-link flex items-center gap-1" onClick={() => setServicesOpen(v => !v)} aria-expanded={servicesOpen}>Servicios <ChevronDown size={14} /></button>
          <AnimatePresence>{servicesOpen && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute left-1/2 top-full mt-4 w-[320px] -translate-x-1/2 rounded-lg border border-[#e7eee9] bg-white p-2 text-[#183728] shadow-xl">{services.map(([label, href]) => <Link key={href} href={href} className="block rounded-md px-4 py-3 text-sm transition hover:bg-[#f0f7f2]">{label}</Link>)}</motion.div>}</AnimatePresence>
        </div>
        <Link className="home-nav-link" href="/#proyectos">Proyectos</Link><Link className="home-nav-link" href="/#nosotros">Nosotros</Link><Link className="home-nav-link" href="/servicios/informes-sostenibilidad-gri">Sostenibilidad</Link><Link className="home-nav-link" href="/contacto">Contacto</Link>
        <Link href="https://wa.me/573023490488" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#087b3c] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#096b37]"><MessageCircle size={14} /> WhatsApp</Link>
      </nav>
      <button className="p-2 lg:hidden" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(v => !v)}>{mobileOpen ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{mobileOpen && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-[#e8eee9] bg-white px-6 pb-5 pt-2 text-[#183728] lg:hidden">
      <Link href="/" className="home-mobile-link">Inicio</Link><button onClick={() => setServicesOpen(v => !v)} className="home-mobile-link flex w-full items-center justify-between">Servicios <ChevronDown size={16} /></button>
      {servicesOpen && <div className="ml-3 border-l border-[#b9d8c3] pl-4">{services.map(([label, href]) => <Link key={href} href={href} className="block py-2 text-sm text-[#52635a]">{label}</Link>)}</div>}
      <Link href="/#proyectos" className="home-mobile-link">Proyectos</Link><Link href="/#nosotros" className="home-mobile-link">Nosotros</Link><Link href="/contacto" className="home-mobile-link">Contacto</Link><Link href="https://wa.me/573023490488" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#087b3c] px-5 py-3 text-sm font-semibold text-white">WhatsApp</Link>
    </motion.nav>}</AnimatePresence>
    <style jsx>{`.home-nav-link{font-size:12px;font-weight:600;letter-spacing:.01em;transition:color .2s}.home-nav-link:hover{color:#168044}.home-mobile-link{display:block;padding:12px 0;font-size:14px;font-weight:600}`}</style>
  </header>;
}
