import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACTO } from "@/data/contacto";

export const Route = createFileRoute("/ubicacion")({
  head: () => ({
    meta: [
      { title: "Ubicación y Horarios | Gorilla Combat" },
      { name: "description", content: "Encuéntranos en San Borja, Lima. Mapa, horarios de atención y cómo llegar a la academia Gorilla Combat." },
      { property: "og:title", content: "Ubicación y Horarios | Gorilla Combat" },
      { property: "og:description", content: "Dirección, mapa y horarios de atención de la academia." },
    ],
  }),
  component: Ubicacion,
});

function Ubicacion() {
  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">UBICACIÓN</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Visita la academia</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display text-3xl">Dirección</h2>
          <p className="mt-4 flex gap-3 text-muted-foreground">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            {CONTACTO.direccion}
          </p>

          <h3 className="mt-10 font-display text-xl">Horarios de atención</h3>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {CONTACTO.horarios.map((h) => (
              <li key={h.dia} className="flex justify-between border-b border-border pb-2">
                <span>{h.dia}</span>
                <span>{h.hora}</span>
              </li>
            ))}
          </ul>

          <Button asChild className="mt-8 rounded-none font-display tracking-widest">
            <a href={CONTACTO.comoLlegar} target="_blank" rel="noopener noreferrer">
              Cómo llegar
            </a>
          </Button>
        </div>

        <div className="min-h-[420px] border border-border">
          <iframe
            title="Mapa de ubicación de Gorilla Combat"
            src={CONTACTO.mapa}
            loading="lazy"
            className="h-full min-h-[420px] w-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}