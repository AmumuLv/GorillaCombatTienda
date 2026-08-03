import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Music2, Phone, Youtube } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CONTACTO, WHATSAPP } from "@/data/contacto";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | Gorilla Combat" },
      { name: "description", content: "Escríbenos para inscripciones, consultas sobre productos o para agendar tu primera clase gratis en Gorilla Combat." },
      { property: "og:title", content: "Contacto | Gorilla Combat" },
      { property: "og:description", content: "Agenda tu primera clase gratis o consulta por productos." },
    ],
  }),
  component: Contacto,
});

const schema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().email("Correo inválido").max(255),
  telefono: z.string().trim().min(6, "Ingresa un teléfono válido").max(20),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más").max(1000, "Máximo 1000 caracteres"),
});

const redes = [
  { nombre: "Facebook", Icon: Facebook, url: "https://facebook.com" },
  { nombre: "Instagram", Icon: Instagram, url: "https://instagram.com" },
  { nombre: "TikTok", Icon: Music2, url: "https://tiktok.com" },
  { nombre: "YouTube", Icon: Youtube, url: "https://youtube.com" },
  { nombre: "WhatsApp", Icon: Phone, url: `https://wa.me/${WHATSAPP}` },
];

function Contacto() {
  const [errores, setErrores] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const res = schema.safeParse(data);
    if (!res.success) {
      const errs: Record<string, string> = {};
      for (const issue of res.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrores(errs);
      return;
    }
    setErrores({});
    e.currentTarget.reset();
    toast.success("Mensaje enviado", { description: "Te responderemos dentro de las próximas 24 horas." });
  };

  return (
    <>
      <section className="bg-ink py-16 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-display text-xs tracking-[0.3em] text-primary">CONTACTO</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Hablemos</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2">
        <form onSubmit={onSubmit} className="space-y-5 border border-border bg-card p-8" noValidate>
          <div>
            <Label htmlFor="nombre">Nombre</Label>
            <Input id="nombre" name="nombre" maxLength={100} className="mt-2 rounded-none" />
            {errores["nombre"] ? <p className="mt-1 text-xs text-destructive">{errores["nombre"]}</p> : null}
          </div>
          <div>
            <Label htmlFor="email">Correo</Label>
            <Input id="email" name="email" type="email" maxLength={255} className="mt-2 rounded-none" />
            {errores["email"] ? <p className="mt-1 text-xs text-destructive">{errores["email"]}</p> : null}
          </div>
          <div>
            <Label htmlFor="telefono">Teléfono</Label>
            <Input id="telefono" name="telefono" maxLength={20} className="mt-2 rounded-none" />
            {errores["telefono"] ? <p className="mt-1 text-xs text-destructive">{errores["telefono"]}</p> : null}
          </div>
          <div>
            <Label htmlFor="mensaje">Mensaje</Label>
            <Textarea id="mensaje" name="mensaje" rows={5} maxLength={1000} className="mt-2 rounded-none" />
            {errores["mensaje"] ? <p className="mt-1 text-xs text-destructive">{errores["mensaje"]}</p> : null}
          </div>
          <Button type="submit" className="w-full rounded-none font-display tracking-widest">
            Enviar mensaje
          </Button>
        </form>

        <div>
          <h2 className="font-display text-3xl">Datos de contacto</h2>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              {CONTACTO.direccion}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              {CONTACTO.telefono}
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              {CONTACTO.email}
            </li>
          </ul>

          <h3 className="mt-10 font-display text-xl">Síguenos</h3>
          <div className="mt-4 flex gap-3">
            {redes.map(({ nombre, Icon, url }) => (
              <a
                key={nombre}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={nombre}
                className="grid h-11 w-11 place-items-center border border-border transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <h3 className="mt-10 font-display text-xl">Horarios de atención</h3>
          <ul className="mt-4 space-y-1 text-muted-foreground">
            {CONTACTO.horarios.map((h) => (
              <li key={h.dia}>
                {h.dia}: {h.hora}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}