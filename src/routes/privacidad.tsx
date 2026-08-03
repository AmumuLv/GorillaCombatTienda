import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de Privacidad | Gorilla Combat" },
      { name: "description", content: "Cómo Gorilla Combat recopila, usa y protege los datos personales de alumnos y clientes de la tienda." },
      { property: "og:title", content: "Política de Privacidad | Gorilla Combat" },
      { property: "og:description", content: "Tratamiento y protección de datos personales en Gorilla Combat." },
    ],
  }),
  component: Privacidad,
});

const secciones = [
  { t: "Datos que recopilamos", p: "Recopilamos nombre, correo, teléfono y los datos que nos envías a través del formulario de contacto o al realizar un pedido. Esta página es mantenida por Gorilla Combat y describe nuestras prácticas actuales." },
  { t: "Uso de la información", p: "Usamos tus datos únicamente para responder consultas, gestionar inscripciones y coordinar pedidos y envíos. No vendemos ni cedemos información a terceros con fines publicitarios." },
  { t: "Carrito de compras", p: "El contenido de tu carrito se guarda localmente en tu navegador. No se envía a nuestros servidores hasta que decides confirmar el pedido por WhatsApp." },
  { t: "Conservación y eliminación", p: "Conservamos los datos de contacto mientras exista una relación comercial o formativa. Puedes solicitar la eliminación de tus datos escribiendo a nuestro correo de contacto." },
  { t: "Tus derechos", p: "Puedes solicitar acceso, rectificación o eliminación de tu información personal. Atendemos las solicitudes dentro de los 15 días hábiles." },
];

function Privacidad() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">Política de privacidad</h1>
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