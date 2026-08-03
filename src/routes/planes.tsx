import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/Reveal";
import { planes } from "@/data/planes";
import { WHATSAPP } from "@/data/contacto";

export const Route = createFileRoute("/planes")({
  head: () => ({
    meta: [
      { title: "Planes de Entrenamiento | Gorilla Combat" },
      {
        name: "description",
        content:
          "Programas de Boxeo, MMA, Muay Thai y Jiu-Jitsu con horarios, niveles y precios. Inscríbete en Gorilla Combat.",
      },
      { property: "og:title", content: "Planes de Entrenamiento | Gorilla Combat" },
      { property: "og:description", content: "Cuatro disciplinas, todos los niveles, horarios de mañana y noche." },
    ],
  }),
  component: Planes,
});

function Planes() {
  const inscribirse = (nombre: string) => {
    const texto = `Hola Gorilla Combat, quiero inscribirme en el plan de ${nombre}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
    toast.success("Te estamos conectando por WhatsApp", { description: `Plan de ${nombre}` });
  };

  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">PLANES DE ENTRENAMIENTO</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Elige tu disciplina</h1>
          <p className="mt-4 max-w-xl text-ink-muted">
            Todos los planes incluyen evaluación inicial, seguimiento de progreso y acceso al área funcional.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-16">
        {planes.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <article id={p.id} className="grid scroll-mt-28 gap-8 border border-border bg-card p-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl">{p.emoji}</span>
                  <h2 className="font-display text-3xl">{p.nombre}</h2>
                </div>
                <p className="mt-4 text-muted-foreground">{p.descripcion}</p>

                <h3 className="mt-7 font-display text-sm tracking-[0.2em] text-primary">Beneficios</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {p.beneficios.map((b) => (
                    <li key={b} className="flex gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-7 font-display text-sm tracking-[0.2em] text-primary">Horarios</h3>
                <ul className="mt-3 space-y-1">
                  {p.horarios.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-muted-foreground">NIVELES</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.niveles.map((n) => (
                      <Badge key={n} variant="secondary" className="rounded-none font-display tracking-widest">
                        {n}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-muted-foreground">MENSUALIDAD</p>
                  <p className="mt-2 font-display text-5xl">{p.precioLabel}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Sin matrícula. Congelamiento disponible.</p>
                  <Button
                    className="mt-6 w-full rounded-none font-display tracking-widest"
                    onClick={() => inscribirse(p.nombre)}
                  >
                    Inscribirme
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}