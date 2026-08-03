import { createFileRoute } from "@tanstack/react-router";
import academia from "@/assets/academia.jpg";
import muay from "@/assets/galeria-muaythai.jpg";
import bjj from "@/assets/galeria-jiujitsu.jpg";
import comp from "@/assets/galeria-competencia.jpg";
import comunidad from "@/assets/galeria-comunidad.jpg";
import guantes from "@/assets/prod-guantes-boxeo.jpg";
import saco from "@/assets/prod-saco.jpg";
import gi from "@/assets/prod-gi.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galería | Gorilla Combat" },
      { name: "description", content: "Entrenamientos, competencias, instalaciones, productos y comunidad Gorilla Combat en imágenes." },
      { property: "og:title", content: "Galería | Gorilla Combat" },
      { property: "og:description", content: "La academia por dentro: entrenamientos, competencias y comunidad." },
    ],
  }),
  component: Galeria,
});

const items = [
  { src: muay, alt: "Entrenamiento de Muay Thai", tag: "Entrenamientos", ancho: true },
  { src: comp, alt: "Competencia de MMA", tag: "Competencias" },
  { src: academia, alt: "Instalaciones de la academia", tag: "Academia" },
  { src: bjj, alt: "Rodada de Jiu-Jitsu", tag: "Entrenamientos" },
  { src: comunidad, alt: "Comunidad Gorilla Combat", tag: "Comunidad", ancho: true },
  { src: guantes, alt: "Guantes de boxeo Gorilla", tag: "Productos" },
  { src: saco, alt: "Saco de boxeo profesional", tag: "Productos" },
  { src: gi, alt: "Gi de Jiu-Jitsu", tag: "Productos" },
];

function Galeria() {
  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">GALERÍA</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Así se vive Gorilla Combat</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.alt} delay={i * 70} className={it.ancho ? "lg:col-span-2" : undefined}>
            <figure className="group relative h-72 overflow-hidden bg-ink">
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                width={1200}
                height={900}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <figcaption className="absolute bottom-0 left-0 bg-primary px-3 py-1 font-display text-xs tracking-widest text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {it.tag}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </section>
    </>
  );
}