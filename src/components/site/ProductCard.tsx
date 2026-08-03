import { toast } from "sonner";
import { formatPEN, type Producto } from "@/data/products";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export function ProductCard({ producto }: { producto: Producto }) {
  const { add, setOpen } = useCart();
  const agotado = producto.stock === 0;

  return (
    <article className="hover-lift group flex flex-col overflow-hidden border border-border bg-card">
      <div className="relative aspect-square overflow-hidden bg-ink">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          loading="lazy"
          width={900}
          height={900}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {producto.precioAntes ? (
          <span className="absolute left-0 top-4 bg-primary px-3 py-1 font-display text-xs tracking-widest text-primary-foreground">
            OFERTA
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-display text-xs tracking-[0.2em] text-muted-foreground">{producto.subcategoria}</p>
        <h3 className="font-display text-lg leading-tight">{producto.nombre}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{producto.descripcion}</p>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="font-display text-2xl">{formatPEN(producto.precio)}</p>
            {producto.precioAntes ? (
              <p className="text-sm text-muted-foreground line-through">{formatPEN(producto.precioAntes)}</p>
            ) : null}
          </div>
          <p className={agotado ? "text-xs text-destructive" : "text-xs text-muted-foreground"}>
            {agotado ? "Sin stock" : `Stock: ${producto.stock}`}
          </p>
        </div>

        <Button
          disabled={agotado}
          onClick={() => {
            add(producto.id);
            setOpen(true);
            toast.success("Agregado al carrito", { description: producto.nombre });
          }}
          className="mt-2 w-full rounded-none font-display tracking-widest"
        >
          Agregar al carrito
        </Button>
      </div>
    </article>
  );
}