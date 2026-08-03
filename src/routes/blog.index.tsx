import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { articulos } from "@/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog y Noticias | Gorilla Combat" },
      { name: "description", content: "Consejos de entrenamiento, técnicas de boxeo, nutrición deportiva, eventos, torneos y lanzamientos de productos." },
      { property: "og:title", content: "Blog y Noticias | Gorilla Combat" },
      { property: "og:description", content: "Contenido de entrenamiento, nutrición y novedades de la academia." },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">BLOG Y NOTICIAS</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Conocimiento de la casa</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-2 lg:grid-cols-3">
        {articulos.map((a, i) => (
          <Reveal key={a.slug} delay={i * 70}>
            <Link
              to="/blog/$slug"
              params={{ slug: a.slug }}
              className="hover-lift flex h-full flex-col border border-border bg-card p-7"
            >
              <p className="font-display text-xs tracking-[0.2em] text-primary">{a.categoria}</p>
              <h2 className="mt-3 font-display text-2xl leading-tight">{a.titulo}</h2>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{a.resumen}</p>
              <p className="mt-5 text-xs text-muted-foreground">{a.fecha}</p>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}