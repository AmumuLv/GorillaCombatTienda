import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart";
import { formatPEN } from "@/data/products";
import { WHATSAPP } from "@/data/contacto";

export function CartDrawer() {
  const { open, setOpen, detalle, subtotal, setCantidad, remove, clear, totalItems } = useCart();

  const enviarPedido = () => {
    const lineas = detalle.map((d) => `• ${d.cantidad} x ${d.producto.nombre} — ${formatPEN(d.producto.precio * d.cantidad)}`);
    const texto = `Hola Gorilla Combat, quiero realizar este pedido:\n\n${lineas.join("\n")}\n\nSubtotal: ${formatPEN(subtotal)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 border-l border-border p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="flex items-center gap-2 font-display text-xl tracking-widest">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Tu carrito ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {detalle.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            <p className="font-display text-lg">Tu carrito está vacío</p>
            <p className="text-sm text-muted-foreground">Agrega equipamiento y vuelve aquí para finalizar tu pedido.</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {detalle.map((d) => (
              <div key={d.producto.id} className="flex gap-4 border-b border-border py-4">
                <img
                  src={d.producto.imagen}
                  alt={d.producto.nombre}
                  loading="lazy"
                  width={80}
                  height={80}
                  className="h-20 w-20 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm">{d.producto.nombre}</p>
                  <p className="text-sm text-muted-foreground">{formatPEN(d.producto.precio)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-7 w-7 rounded-none"
                      onClick={() => setCantidad(d.producto.id, d.cantidad - 1)}
                      aria-label="Quitar una unidad"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm">{d.cantidad}</span>
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-7 w-7 rounded-none"
                      onClick={() => setCantidad(d.producto.id, d.cantidad + 1)}
                      aria-label="Agregar una unidad"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="ml-auto h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => remove(d.producto.id)}
                      aria-label="Eliminar del carrito"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {detalle.length > 0 ? (
          <div className="border-t border-border px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="font-display tracking-widest">Subtotal</span>
              <span className="font-display text-2xl">{formatPEN(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Envío calculado al confirmar el pedido.</p>
            <Separator className="my-4" />
            <Button className="w-full rounded-none font-display tracking-widest" onClick={enviarPedido}>
              Finalizar pedido por WhatsApp
            </Button>
            <Button variant="ghost" className="mt-2 w-full rounded-none text-xs" onClick={clear}>
              Vaciar carrito
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}