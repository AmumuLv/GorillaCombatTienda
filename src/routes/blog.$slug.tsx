import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articulos } from "@/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const articulo = articulos.find((a) => a.slug === params.slug);
    if (!articulo) throw notFound();
    return { articulo };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Artículo no disponible | Gorilla Combat" }, { name: "robots", content: "noindex" }] };
    }
    const { articulo } = loaderData;
    return {
      meta: [
        { title: `${articulo.titulo} | Gorilla Combat` },
        { name: "description", content: articulo.resumen },
        { property: "og:title", content: articulo.titulo },
        { property: "og:description", content: articulo.resumen },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ArticuloPage,
});

function ArticuloPage() {
  const { articulo } = Route.useLoaderData();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Link to="/blog" className="font-display text-xs tracking-[0.2em] text-primary">
        ← Volver al blog
      </Link>
      <p className="mt-8 font-display text-xs tracking-[0.2em] text-muted-foreground">
        {articulo.categoria} · {articulo.fecha}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{articulo.titulo}</h1>
      <div className="mt-8 space-y-5 text-muted-foreground">
        {articulo.contenido.map((p: string) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </article>
  );
}