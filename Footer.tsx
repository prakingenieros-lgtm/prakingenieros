import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";
const services = [["Gestión RCD", "/servicios/plan-gestion-rcd"], ["PIN Ambiental", "/servicios/pin-ambiental"], ["Asesoría construcción", "/servicios/asesoria-construccion"], ["Consultoría ambiental", "/servicios/consultoria-ambiental"], ["Certificación EDGE", "/servicios/certificacion-edge"], ["Informes GRI", "/servicios/informes-sostenibilidad-gri"]];
export default function Footer() {
  return <footer className="border-t border-[#edf1ee] bg-white text-[#20382b]">
    <div className="mx-auto max-w-7xl px-6 py-9 md:px-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="PRAK Ingenieros, inicio"><img src="/logomain.png" alt="PRAK Ingenieros" className="h-11 w-auto" /></Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#43564a]"> <Link href="/">Inicio</Link><Link href="/#servicios">Servicios</Link><Link href="/#proyectos">Proyectos</Link><Link href="/#nosotros">Nosotros</Link><Link href="/servicios/informes-sostenibilidad-gri">Sostenibilidad</Link><Link href="/contacto">Contacto</Link></nav>
        <a href="mailto:coordinador@prakingenieros.com" aria-label="Correo" className="inline-flex items-center gap-2 text-xs font-semibold text-[#126b39]"><Mail size={17}/> coordinador@prakingenieros.com</a>
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-[#edf1ee] pt-5 text-[11px] text-[#758279] md:flex-row md:items-center md:justify-between"><p>© {new Date().getFullYear()} PRAK Ingenieros S.A.S. Todos los derechos reservados.</p><p className="flex items-center gap-4"><span className="inline-flex items-center gap-1"><MapPin size={12}/> Bogotá, Colombia</span><span className="inline-flex items-center gap-1"><Clock size={12}/> Lun – Vie · 8:00 a. m. – 6:00 p. m.</span></p></div>
    </div>
  </footer>;
}
