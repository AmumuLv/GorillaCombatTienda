import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Dumbbell, ShieldCheck, Users } from "lucide-react";
import hero from "@/assets/hero-boxeo.jpg";
import academia from "@/assets/academia.jpg";
import galeriaMuay from "@/assets/galeria-muaythai.jpg";
import galeriaBjj from "@/assets/galeria-jiujitsu.jpg";
import galeriaComp from "@/assets/galeria-competencia.jpg";
import galeriaCom from "@/assets/galeria-comunidad.jpg";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { Counter, Reveal } from "@/components/site/Reveal";
import { productos } from "@/data/products";
import { planes } from "@/data/planes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gorilla Combat | Academia de Combate y Tienda Deportiva" },
      {
        name: "description",
        content:
          "Entrena Boxeo, MMA y Jiu-Jitsu con el entrenador Franco y compra equipamiento original en la tienda Gorilla Combat.",
      },
      { property: "og:title", content: "Gorilla Combat | Academia de Combate y Tienda Deportiva" },
      {
        property: "og:description",
        content: "Entrena Boxeo, MMA y Jiu-Jitsu con el entrenador Franco y compra equipamiento original en la tienda Gorilla Combat.",
      },
    ],
  }),
  component: Index,
});

const razones = [
  { Icon: Award, titulo: "Entrenadores certificados", texto: "Coaches con aval federativo y experiencia real en competencia nacional e internacional." },
  { Icon: Dumbbell, titulo: "Equipamiento profesional", texto: "Ring, jaula, área de grappling, sacos y zona funcional en más de 600 m² de entrenamiento." },
  { Icon: ShieldCheck, titulo: "Productos originales", texto: "Todo lo que vendemos lo usamos primero. Garantía de seis meses en equipamiento." },
  { Icon: Users, titulo: "Clases para todos los niveles", texto: "Desde tu primera clase hasta preparación para competencia amateur y profesional." },
];

function Index() {
  const destacados = productos.filter((p) => p.destacado).slice(0, 4);

  return (
    <>
      <section className="relative isolate min-h-[85vh] overflow-hidden bg-ink text-ink-foreground">
        <img
          src={hero}
          alt="Boxeador entrenando en la academia Gorilla Combat"
          width={1600}
          height={1104}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/20" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-4 py-20">
          <p className="reveal font-display text-xs tracking-[0.35em] text-primary">DESDE EL 2010 · LIMA, PERÚ</p>
          <h1 className="reveal mt-5 max-w-3xl font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
            Forja tu <span className="text-primary">disciplina</span>, domina el combate
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg text-ink-muted">
            Academia de deportes de combate y tienda deportiva premium. El lugar donde la técnica se construye golpe a
            golpe y el equipamiento está a la altura de tu esfuerzo.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-4">
            <Button asChild size="lg" className="rounded-none font-display tracking-widest">
              <Link to="/tienda">Comprar ahora</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none border-ink-foreground/40 bg-transparent font-display tracking-widest text-ink-foreground hover:bg-ink-foreground hover:text-ink"
            >
              <Link to="/planes">Únete a Gorilla Combat</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-background py-3">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-10">
              {["Boxeo", "Muay Thai", "MMA", "Jiu-Jitsu", "Defensa personal", "Competencia amateur"].map((t) => (
                <span key={t} className="font-display text-sm tracking-[0.3em] text-muted-foreground">
                  {t} <span className="text-primary">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <Reveal>
          <p className="font-display text-xs tracking-[0.3em] text-primary">DOS CAMINOS, UNA MISMA MENTALIDAD</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl sm:text-5xl">Entrena con nosotros o equípate con nosotros</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link to="/planes" className="hover-lift group relative block overflow-hidden bg-ink">
              <img
                src={academia}
                alt="Interior de la academia Gorilla Combat"
                loading="lazy"
                width={1408}
                height={912}
                className="h-[380px] w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-ink to-transparent p-8 text-ink-foreground">
                <h3 className="font-display text-3xl">La academia</h3>
                <p className="mt-2 max-w-md text-sm text-ink-muted">
                  Cuatro disciplinas, horarios de mañana y noche, y un sistema de progreso por niveles.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-sm tracking-widest text-primary">
                  Ver planes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <Link to="/tienda" className="hover-lift group relative block overflow-hidden bg-ink">
              <img
                src={galeriaComp}
                alt="Competencia de MMA"
                loading="lazy"
                width={1200}
                height={900}
                className="h-[380px] w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-ink to-transparent p-8 text-ink-foreground">
                <h3 className="font-display text-3xl">La tienda</h3>
                <p className="mt-2 max-w-md text-sm text-ink-muted">
                  Guantes, protecciones, gis, rashguards y la línea propia Gorilla Combat.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-sm tracking-widest text-primary">
                  Ir a la tienda <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-accent/60 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-xs tracking-[0.3em] text-primary">DISCIPLINAS</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">Elige tu programa</h2>
            </div>
            <Button asChild variant="outline" className="rounded-none font-display tracking-widest">
              <Link to="/planes">Ver todos los planes</Link>
            </Button>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {planes.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <Link
                  to="/planes"
                  hash={p.id}
                  className="hover-lift group flex h-full flex-col border border-border bg-card p-7"
                >
                  <span className="text-3xl">{p.emoji}</span>
                  <h3 className="mt-4 font-display text-2xl">{p.nombre}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.descripcion}</p>
                  <p className="mt-5 font-display text-lg text-primary">{p.precioLabel}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.3em] text-primary">TIENDA</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Productos destacados</h2>
          </div>
          <Button asChild variant="outline" className="rounded-none font-display tracking-widest">
            <Link to="/tienda">Ver catálogo completo</Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <ProductCard producto={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <p className="font-display text-xs tracking-[0.3em] text-primary">POR QUÉ ENTRENAR CON NOSOTROS</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl sm:text-5xl">Un estándar que se nota desde la primera clase</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {razones.map((r, i) => (
              <Reveal key={r.titulo} delay={i * 100}>
                <div className="hover-lift h-full border border-ink-muted/20 bg-ink p-7">
                  <r.Icon className="h-8 w-8 text-primary" />
                  <h3 className="mt-5 font-display text-xl">{r.titulo}</h3>
                  <p className="mt-3 text-sm text-ink-muted">{r.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-8 border-t border-ink-muted/20 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { to: 15, suffix: "", label: "años de experiencia" },
              { to: 800, suffix: "", label: "alumnos formados" },
              { to: 5, suffix: "", label: "disciplinas" },
              { to: 100, suffix: "", label: "productos disponibles" },
            ].map((c) => (
              <div key={c.label}>
                <p className="font-display text-5xl text-primary">
                  <Counter to={c.to} suffix={c.suffix} />
                </p>
                <p className="mt-2 text-sm uppercase tracking-widest text-ink-muted">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.3em] text-primary">GALERÍA</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">La casa por dentro</h2>
          </div>
          <Button asChild variant="outline" className="rounded-none font-display tracking-widest">
            <Link to="/galeria">Ver galería</Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { src: galeriaMuay, alt: "Entrenamiento de Muay Thai" },
            { src: galeriaBjj, alt: "Rodada de Jiu-Jitsu" },
            { src: galeriaComp, alt: "Competencia de MMA" },
            { src: galeriaCom, alt: "Comunidad Gorilla Combat" },
          ].map((g, i) => (
            <Reveal key={g.alt} delay={i * 80}>
              <div className="group overflow-hidden bg-ink">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="font-display text-4xl sm:text-5xl">Tu primera clase es gratis</h2>
          <p className="mx-auto mt-4 max-w-xl">
            Ven, conoce la academia y entrena una sesión completa con nuestros coaches sin ningún compromiso.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary" className="rounded-none font-display tracking-widest">
              <Link to="/contacto">Agendar mi clase</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
