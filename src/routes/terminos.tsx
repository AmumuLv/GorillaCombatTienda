import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y Condiciones | Gorilla Combat" },
      { name: "description", content: "Condiciones de uso del sitio, de las membresías de la academia y de las compras en la tienda Gorilla Combat." },
      { property: "og:title", content: "Términos y Condiciones | Gorilla Combat" },
      { property: "og:description", content: "Condiciones de membresías, compras, envíos y garantías." },
    ],
  }),
  component: Terminos,
});

const secciones = [
  { t: "Membresías", p: "Las mensualidades son personales e intransferibles y se activan desde la fecha de pago. Se permite congelar hasta 15 días por mes avisando con 48 horas de anticipación." },
  { t: "Uso de las instalaciones", p: "El alumno debe presentar declaración de salud vigente y respetar el reglamento interno, incluyendo el uso obligatorio de protecciones durante el sparring." },
  { t: "Compras y precios", p: "Los precios están expresados en soles e incluyen impuestos. La confirmación del pedido depende de la disponibilidad de stock al momento de la coordinación." },
  { t: "Envíos", p: "Los envíos en Lima se entregan en 24 a 48 horas y a provincias entre 3 y 5 días hábiles mediante agencia de transporte." },
  { t: "Cambios y garantías", p: "Aceptamos cambios dentro de los 7 días de recibido el producto, sin uso y con empaque original. La garantía por defectos de fabricación es de 6 meses." },
  { t: "Modificaciones", p: "Gorilla Combat puede actualizar estos términos. La versión vigente es siempre la publicada en esta página." },
];

function Terminos() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">Términos y condiciones</h1>
      <p className="mt-3 text-sm text-muted-foreground">Última actualización: agosto 2026</p>
      <div className="mt-10 space-y-8">
        {secciones.map((s) => (
          <div key={s.t}>
            <h2 className="font-display text-xl">{s.t}</h2>
            <p className="mt-2 text-muted-foreground">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}