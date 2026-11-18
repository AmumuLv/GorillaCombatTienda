import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/sigesti/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iniciar sesión | SIGESTI CASMA" },
      { name: "description", content: "Acceso al Sistema de Gestión de Servicios de TI." },
      { property: "og:title", content: "Iniciar sesión | SIGESTI CASMA" },
      { property: "og:description", content: "Acceso al Sistema de Gestión de Servicios de TI." },
    ],
  }),
  component: Login,
});

function Login() {
  const { iniciarSesion, sesion, cerrarSesion, estado } = useStore();
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [ver, setVer] = useState(false);
  const [err, setErr] = useState("");
  if (sesion)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <h1 className="text-2xl font-bold">Bienvenido, {sesion.nombre}</h1>
        <p className="text-muted-foreground">Rol: {sesion.rol} · Incidencias: {estado.incidencias.length} · Activos: {estado.activos.length} (DATOS DEMO)</p>
        <p className="text-sm text-muted-foreground">Los módulos del panel están pendientes de construir.</p>
        <button className="rounded-md border px-4 py-2" onClick={cerrarSesion}>Cerrar sesión</button>
      </div>
    );
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted p-6">
      <form
        className="w-full max-w-sm space-y-4 rounded-lg border bg-card p-8 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          const r = iniciarSesion(u, p);
          setErr(r.ok ? "" : (r.error ?? "Error"));
        }}
      >
        <div className="text-center">
          <h1 className="text-xl font-bold">Sistema de Gestión de Servicios TI</h1>
          <p className="text-sm text-muted-foreground">Municipalidad Provincial de Casma</p>
        </div>
        <input className="w-full rounded-md border px-3 py-2" placeholder="Usuario" value={u} onChange={(e) => setU(e.target.value)} />
        <div className="flex gap-2">
          <input className="w-full rounded-md border px-3 py-2" type={ver ? "text" : "password"} placeholder="Contraseña" value={p} onChange={(e) => setP(e.target.value)} />
          <button type="button" className="rounded-md border px-3 text-sm" onClick={() => setVer(!ver)}>{ver ? "Ocultar" : "Ver"}</button>
        </div>
        {err && <p className="text-sm text-destructive">{err}</p>}
        <button className="w-full rounded-md bg-primary py-2 font-medium text-primary-foreground">Iniciar sesión</button>
        <p className="text-center text-xs text-muted-foreground">DATOS DEMO: admin / admin123</p>
      </form>
    </div>
  );
}
