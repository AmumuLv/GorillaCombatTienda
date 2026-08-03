import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { productos } from "@/data/products";

export const Route = createFileRoute("/promociones")({
  head: () => ({
    meta: [
      { title: "Promociones y Combos | Gorilla Combat" },
      { name: "description", content: "Ofertas especiales, descuentos y combos de equipamiento y planes de entrenamiento en Gorilla Combat." },
      { property: "og:title", content: "Promociones y Combos | Gorilla Combat" },
      { property: "og:description", content: "Descuentos en equipamiento y combos de inicio para nuevos alumnos." },
    ],
  }),
  component: Promociones,
});

const combos = [
  { titulo: "Combo Inicio Boxeo", detalle: "Guantes 12oz + vendas + bucal", antes: "S/ 263", ahora: "S/ 199" },
  { titulo: "Combo No-Gi", detalle: "Rashguard + shorts grappling", antes: "S/ 234", ahora: "S/ 179" },
  { titulo: "Combo Alumno Nuevo", detalle: "Primer mes de plan + polo Gorilla", antes: "S/ 249", ahora: "S/ 189" },
];

function Promociones() {
  const ofertas = productos.filter((p) => p.precioAntes);

  return (
    <>
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em]">PROMOCIONES</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Ofertas de la temporada</h1>
          <p className="mt-4 max-w-xl">Descuentos reales en equipamiento y combos pensados para arrancar sin gastar de más.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-display text-4xl">Combos destacados</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {combos.map((c, i) => (
            <Reveal key={c.titulo} delay={i * 90}>
              <div className="hover-lift flex h-full flex-col border border-border bg-card p-8">
                <h3 className="font-display text-2xl">{c.titulo}</h3>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{c.detalle}</p>
                <p className="mt-5 text-sm text-muted-foreground line-through">{c.antes}</p>
                <p className="font-display text-4xl text-primary">{c.ahora}</p>
                <Button asChild className="mt-6 rounded-none font-display tracking-widest">
                  <Link to="/contacto">Quiero este combo</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <h2 className="mt-20 font-display text-4xl">Productos en oferta</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ofertas.map((p) => (
            <ProductCard key={p.id} producto={p} />
          ))}
        </div>
      </section>
    </>
  );
}