import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Music2, Phone, Youtube } from "lucide-react";
import logo from "@/assets/logo-gorilla.png";
import { CONTACTO, WHATSAPP } from "@/data/contacto";

const redes = [
  { nombre: "Facebook", Icon: Facebook, url: "https://facebook.com" },
  { nombre: "Instagram", Icon: Instagram, url: "https://instagram.com" },
  { nombre: "TikTok", Icon: Music2, url: "https://tiktok.com" },
  { nombre: "YouTube", Icon: Youtube, url: "https://youtube.com" },
  { nombre: "WhatsApp", Icon: Phone, url: `https://wa.me/${WHATSAPP}` },
];

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Gorilla Combat" width={48} height={48} loading="lazy" className="h-12 w-12 object-contain" />
            <span className="font-display text-xl tracking-widest">Gorilla Combat</span>
          </div>
          <p className="mt-4 text-sm text-ink-muted">
            Academia de deportes de combate y tienda deportiva. Formamos disciplina desde el 2010.
          </p>
          <div className="mt-5 flex gap-3">
            {redes.map(({ nombre, Icon, url }) => (
              <a
                key={nombre}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={nombre}
                className="grid h-10 w-10 place-items-center border border-ink-muted/30 transition-colors hover:border-primary hover:bg-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.2em] text-primary">Enlaces rápidos</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {[
              { to: "/nosotros", label: "Sobre nosotros" },
              { to: "/planes", label: "Planes de entrenamiento" },
              { to: "/tienda", label: "Tienda online" },
              { to: "/promociones", label: "Promociones" },
              { to: "/galeria", label: "Galería" },
              { to: "/blog", label: "Blog y noticias" },
              { to: "/faq", label: "Preguntas frecuentes" },
              { to: "/ubicacion", label: "Ubicación" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.2em] text-primary">Categorías</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {[
              { cat: "boxeo", label: "Boxeo" },
              { cat: "mma", label: "MMA" },
              { cat: "jiujitsu", label: "Jiu-Jitsu" },
              { cat: "ropa", label: "Ropa Gorilla Combat" },
            ].map((c) => (
              <li key={c.cat}>
                <Link to="/tienda" search={{ cat: c.cat }} className="transition-colors hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-[0.2em] text-primary">Horarios y ubicación</h3>
          <ul className="mt-4 space-y-1 text-sm text-ink-muted">
            {CONTACTO.horarios.map((h) => (
              <li key={h.dia}>
                {h.dia}: {h.hora}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-sm text-ink-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {CONTACTO.direccion}
          </p>
          <p className="mt-2 text-sm text-ink-muted">{CONTACTO.telefono}</p>
          <p className="text-sm text-ink-muted">{CONTACTO.email}</p>
        </div>
      </div>

      <div className="border-t border-ink-muted/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gorilla Combat. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link to="/privacidad" className="transition-colors hover:text-primary">
              Política de privacidad
            </Link>
            <Link to="/terminos" className="transition-colors hover:text-primary">
              Términos y condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}