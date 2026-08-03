import { createFileRoute } from "@tanstack/react-router";
import { Compass, Eye, Flag, Shield } from "lucide-react";
import academia from "@/assets/academia.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Sobre Gorilla Combat | Historia, Misión y Valores" },
      {
        name: "description",
        content:
          "Conoce la historia de Gorilla Combat, nuestra misión, visión, valores y por qué somos la academia de combate elegida desde el 2010.",
      },
      { property: "og:title", content: "Sobre Gorilla Combat" },
      { property: "og:description", content: "Historia, misión, visión y valores de la academia." },
    ],
  }),
  component: Nosotros,
});

const valores = [
  { Icon: Shield, titulo: "Disciplina", texto: "La técnica se construye con asistencia constante, no con motivación pasajera." },
  { Icon: Flag, titulo: "Respeto", texto: "Dentro del tatami todos son iguales: el nivel se demuestra entrenando." },
  { Icon: Compass, titulo: "Superación", texto: "Compites contra la versión tuya de la semana pasada, no contra el resto." },
  { Icon: Eye, titulo: "Comunidad", texto: "El equipo sostiene al alumno cuando la motivación falla." },
];

function Nosotros() {
  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">SOBRE NOSOTROS</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Gorilla Combat</h1>
          <p className="mt-4 max-w-2xl text-ink-muted">
            Una academia nacida en un garaje con dos sacos, hoy convertida en referente de deportes de combate y
            equipamiento deportivo.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <img
            src={academia}
            alt="Instalaciones de la academia Gorilla Combat"
            loading="lazy"
            width={1408}
            height={912}
            className="w-full object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-display text-4xl">Nuestra historia</h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Gorilla Combat abrió sus puertas en 2010 con dos sacos, un espejo y un grupo de doce alumnos que querían
              aprender a boxear en serio. Nuestro fundador venía del circuito amateur y tenía una idea simple: enseñar
              técnica real, sin atajos y sin promesas de resultados milagrosos.
            </p>
            <p>
              Tres mudanzas después, la academia ocupa más de 600 m² con ring, área de grappling, jaula y zona
              funcional. En el camino sumamos Muay Thai, MMA y Jiu-Jitsu, y formamos competidores que hoy representan al
              equipo en torneos nacionales.
            </p>
            <p>
              La tienda nació de una necesidad de nuestros propios alumnos: conseguir equipamiento original que
              resistiera el ritmo de entrenamiento. Hoy es una línea completa que probamos en casa antes de venderla.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-accent/60 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2">
          <Reveal>
            <div className="h-full border border-border bg-card p-8">
              <h2 className="font-display text-3xl text-primary">Misión</h2>
              <p className="mt-4 text-muted-foreground">
                Formar personas disciplinadas a través de los deportes de combate, entregando enseñanza técnica de alto
                nivel y equipamiento confiable para que cada alumno entrene seguro y progrese de forma medible.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full border border-border bg-card p-8">
              <h2 className="font-display text-3xl text-primary">Visión</h2>
              <p className="mt-4 text-muted-foreground">
                Ser la academia y marca deportiva de combate más reconocida del país en 2030, con sedes en las
                principales ciudades y una línea de equipamiento propia presente en cada gimnasio serio.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <h2 className="font-display text-4xl">Nuestros valores</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map((v, i) => (
            <Reveal key={v.titulo} delay={i * 90}>
              <div className="hover-lift h-full border border-border bg-card p-7">
                <v.Icon className="h-8 w-8 text-primary" />
                <h3 className="mt-5 font-display text-xl">{v.titulo}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-4xl">¿Por qué elegir Gorilla Combat?</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              "Grupos reducidos con corrección técnica individual en cada clase.",
              "Entrenadores con licencia federativa y experiencia en competencia.",
              "Metodología por niveles con evaluaciones trimestrales.",
              "Instalaciones con ring, jaula, tatami y zona funcional.",
              "Tienda propia con equipamiento probado por el equipo.",
              "Comunidad activa con torneos internos y actividades fuera del gimnasio.",
            ].map((t) => (
              <li key={t} className="border-l-2 border-primary pl-4 text-ink-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}