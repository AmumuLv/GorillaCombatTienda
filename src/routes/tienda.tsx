import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { categorias, productos, type Categoria } from "@/data/products";

type TiendaSearch = { cat?: string | undefined };

export const Route = createFileRoute("/tienda")({
  validateSearch: (search: Record<string, unknown>): TiendaSearch => ({
    cat: typeof search["cat"] === "string" ? search["cat"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Tienda Online | Gorilla Combat" },
      {
        name: "description",
        content:
          "Guantes, vendas, cascos, gis, rashguards, shorts y ropa Gorilla Combat. Equipamiento original para Boxeo, MMA y Jiu-Jitsu.",
      },
      { property: "og:title", content: "Tienda Online | Gorilla Combat" },
      { property: "og:description", content: "Equipamiento deportivo original con envío a todo el país." },
    ],
  }),
  component: Tienda,
});

type Orden = "relevancia" | "precio-asc" | "precio-desc";

function Tienda() {
  const { cat } = Route.useSearch();
  const [query, setQuery] = useState("");
  const [categoria, setCategoria] = useState<Categoria | "todas">((cat as Categoria) ?? "todas");
  const [sub, setSub] = useState<string>("todas");
  const [orden, setOrden] = useState<Orden>("relevancia");

  const subcategorias = useMemo(
    () =>
      categoria === "todas"
        ? []
        : Array.from(new Set(productos.filter((p) => p.categoria === categoria).map((p) => p.subcategoria))),
    [categoria],
  );

  const lista = useMemo(() => {
    let res = productos.filter((p) => {
      const coincideCat = categoria === "todas" || p.categoria === categoria;
      const coincideSub = sub === "todas" || p.subcategoria === sub;
      const q = query.trim().toLowerCase();
      const coincideQ =
        q === "" ||
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.subcategoria.toLowerCase().includes(q);
      return coincideCat && coincideSub && coincideQ;
    });
    if (orden === "precio-asc") res = [...res].sort((a, b) => a.precio - b.precio);
    if (orden === "precio-desc") res = [...res].sort((a, b) => b.precio - a.precio);
    return res;
  }, [categoria, sub, query, orden]);

  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">TIENDA ONLINE</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Equípate como un profesional</h1>
          <p className="mt-4 max-w-xl text-ink-muted">
            Selección probada por nuestros coaches y competidores. Envíos a todo el país y garantía de seis meses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex flex-col gap-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar guantes, gis, rashguards..."
              className="rounded-none pl-9"
              aria-label="Buscar productos"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <FiltroBtn activo={categoria === "todas"} onClick={() => { setCategoria("todas"); setSub("todas"); }}>
              Todas
            </FiltroBtn>
            {categorias.map((c) => (
              <FiltroBtn
                key={c.id}
                activo={categoria === c.id}
                onClick={() => {
                  setCategoria(c.id);
                  setSub("todas");
                }}
              >
                {c.icono} {c.nombre}
              </FiltroBtn>
            ))}
          </div>

          {subcategorias.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              <FiltroBtn pequeno activo={sub === "todas"} onClick={() => setSub("todas")}>
                Todas las subcategorías
              </FiltroBtn>
              {subcategorias.map((s) => (
                <FiltroBtn key={s} pequeno activo={sub === s} onClick={() => setSub(s)}>
                  {s}
                </FiltroBtn>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-3">
            <p className="text-sm text-muted-foreground">{lista.length} productos</p>
            <div className="flex gap-2">
              {(
                [
                  ["relevancia", "Relevancia"],
                  ["precio-asc", "Menor precio"],
                  ["precio-desc", "Mayor precio"],
                ] as const
              ).map(([valor, label]) => (
                <button
                  key={valor}
                  onClick={() => setOrden(valor)}
                  className={
                    orden === valor
                      ? "font-display text-xs tracking-widest text-primary underline underline-offset-4"
                      : "font-display text-xs tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {lista.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            No encontramos productos con esos filtros. Intenta con otra búsqueda.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lista.map((p) => (
              <ProductCard key={p.id} producto={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function FiltroBtn({
  children,
  activo,
  onClick,
  pequeno,
}: {
  children: React.ReactNode;
  activo: boolean;
  onClick: () => void;
  pequeno?: boolean;
}) {
  return (
    <Button
      variant={activo ? "default" : "outline"}
      size={pequeno ? "sm" : "default"}
      onClick={onClick}
      className="rounded-none font-display text-xs tracking-widest"
    >
      {children}
    </Button>
  );
}