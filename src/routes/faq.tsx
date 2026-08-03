import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Preguntas Frecuentes | Gorilla Combat" },
      { name: "description", content: "Resolvemos dudas sobre inscripciones, compras, envíos, garantías y métodos de pago en Gorilla Combat." },
      { property: "og:title", content: "Preguntas Frecuentes | Gorilla Combat" },
      { property: "og:description", content: "Inscripciones, compras, envíos, garantías y pagos." },
    ],
  }),
  component: Faq,
});

const faqs = [
  { q: "¿Cómo me inscribo en un plan?", a: "Puedes inscribirte desde la página de Planes con el botón Inscribirme, o acercarte a la academia en horario de atención. Solo necesitas tu documento de identidad y completar la ficha de salud." },
  { q: "¿Necesito experiencia previa?", a: "No. Los grupos de nivel principiante empiezan desde cero con fundamentos, y siempre hay un coach corrigiendo técnica de forma individual." },
  { q: "¿Puedo congelar mi mensualidad?", a: "Sí. Puedes congelar hasta 15 días por mes por motivos de viaje, trabajo o lesión, avisando con 48 horas de anticipación." },
  { q: "¿Cómo compro en la tienda online?", a: "Agrega los productos al carrito y finaliza el pedido por WhatsApp. Te confirmamos stock, costo de envío y método de pago en el momento." },
  { q: "¿Hacen envíos a todo el país?", a: "Sí. En Lima el envío demora entre 24 y 48 horas; a provincias, entre 3 y 5 días hábiles mediante agencia de transporte." },
  { q: "¿Qué garantía tienen los productos?", a: "Todos los productos tienen 6 meses de garantía por defectos de fabricación. No cubre desgaste por uso ni daños por mal mantenimiento." },
  { q: "¿Puedo cambiar un producto?", a: "Sí, dentro de los 7 días posteriores a la entrega, siempre que el producto esté sin uso y con su empaque original." },
  { q: "¿Qué métodos de pago aceptan?", a: "Efectivo, tarjetas de débito y crédito, transferencias bancarias, Yape y Plin, tanto en la academia como para pedidos online." },
];

function Faq() {
  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">AYUDA</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Preguntas frecuentes</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-display text-base tracking-wide uppercase">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}