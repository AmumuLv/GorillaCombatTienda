import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import logo from "@/assets/logo-gorilla.png";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/planes", label: "Planes" },
  { to: "/tienda", label: "Tienda" },
  { to: "/promociones", label: "Promociones" },
  { to: "/galeria", label: "Galería" },
  { to: "/blog", label: "Blog" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const { totalItems, setOpen } = useCart();
  const [menu, setMenu] = useState(false);

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center font-display text-[11px] tracking-[0.18em] sm:text-xs">
          Especialistas en Boxeo, Muay Thai, MMA y Jiu-Jitsu desde el 2010
        </p>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:flex lg:justify-between">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <img src={logo} alt="Gorilla Combat" width={44} height={44} className="h-11 w-11 shrink-0 object-contain" />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-none tracking-widest">Gorilla Combat</span>
              <span className="block text-[10px] tracking-[0.3em] text-muted-foreground">ACADEMIA & TIENDA</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="relative font-display text-sm tracking-widest uppercase transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:origin-left hover:after:scale-x-100"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setOpen(true)}
              aria-label="Abrir carrito"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {totalItems}
                </span>
              ) : null}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMenu((v) => !v)}
              aria-label="Abrir menú"
            >
              {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menu ? (
          <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMenu(false)}
                className="block border-b border-border py-3 font-display text-sm uppercase tracking-widest last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
    </>
  );
}