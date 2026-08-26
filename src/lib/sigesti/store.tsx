import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { crearDatosDemo } from "./seed";
import type { AuditLog, EstadoApp, Usuario } from "./types";

const STORAGE_KEY = "sigesti:estado:v1";
const SESSION_KEY = "sigesti:sesion:v1";

type Coleccion = keyof Omit<EstadoApp, "config">;

interface StoreValue {
  estado: EstadoApp;
  listo: boolean;
  sesion: Usuario | null;
  iniciarSesion: (usuario: string, password: string) => { ok: boolean; error?: string };
  cerrarSesion: () => void;
  crear: <K extends Coleccion>(coleccion: K, item: EstadoApp[K][number], detalle?: string) => void;
  actualizar: <K extends Coleccion>(
    coleccion: K,
    id: string,
    cambios: Partial<EstadoApp[K][number]>,
    detalle?: string,
  ) => void;
  eliminar: (coleccion: Coleccion, id: string, detalle?: string) => void;
  setConfig: (cambios: Partial<EstadoApp["config"]>) => void;
  registrarAuditoria: (modulo: string, accion: string, detalle: string) => void;
  reiniciarDemo: () => void;
  limpiarDatos: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function leerEstado(): EstadoApp {
  if (typeof window === "undefined") return crearDatosDemo();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as EstadoApp;
  } catch {
    /* estado corrupto: se regenera */
  }
  return crearDatosDemo();
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoApp>(() => crearDatosDemo());
  const [sesion, setSesion] = useState<Usuario | null>(null);
  const [listo, setListo] = useState(false);

  // La hidratación ocurre en el cliente para evitar desajustes con el SSR.
  useEffect(() => {
    const cargado = leerEstado();
    setEstado(cargado);
    try {
      const s = window.localStorage.getItem(SESSION_KEY);
      if (s) {
        const id = JSON.parse(s) as string;
        setSesion(cargado.usuarios.find((u) => u.id === id) ?? null);
      }
    } catch {
      /* sin sesión */
    }
    setListo(true);
  }, []);

  useEffect(() => {
    if (!listo) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  }, [estado, listo]);

  const auditar = useCallback(
    (previo: EstadoApp, modulo: string, accion: string, detalle: string): AuditLog[] => {
      const log: AuditLog = {
        id: `AU-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        fecha: new Date().toISOString(),
        usuario: sesion?.nombre ?? "Sistema",
        modulo,
        accion,
        detalle,
      };
      return [log, ...previo.auditoria].slice(0, 500);
    },
    [sesion],
  );

  const crear = useCallback<StoreValue["crear"]>(
    (coleccion, item, detalle) => {
      setEstado((prev) => ({
        ...prev,
        [coleccion]: [item as never, ...(prev[coleccion] as unknown[])] as never,
        auditoria: auditar(prev, coleccion, "Creación", detalle ?? `Nuevo registro en ${coleccion}`),
      }));
    },
    [auditar],
  );

  const actualizar = useCallback<StoreValue["actualizar"]>(
    (coleccion, id, cambios, detalle) => {
      setEstado((prev) => ({
        ...prev,
        [coleccion]: (prev[coleccion] as Array<{ id: string }>).map((it) =>
          it.id === id ? { ...it, ...cambios } : it,
        ) as never,
        auditoria: auditar(
          prev,
          coleccion,
          "Modificación",
          detalle ?? `Se actualizó el registro ${id}`,
        ),
      }));
    },
    [auditar],
  );

  const eliminar = useCallback<StoreValue["eliminar"]>(
    (coleccion, id, detalle) => {
      setEstado((prev) => ({
        ...prev,
        [coleccion]: (prev[coleccion] as Array<{ id: string }>).filter(
          (it) => it.id !== id,
        ) as never,
        auditoria: auditar(prev, coleccion, "Eliminación", detalle ?? `Se eliminó el registro ${id}`),
      }));
    },
    [auditar],
  );

  const setConfig = useCallback<StoreValue["setConfig"]>(
    (cambios) => {
      setEstado((prev) => ({
        ...prev,
        config: { ...prev.config, ...cambios },
        auditoria: auditar(prev, "Configuración", "Modificación", "Se actualizó la configuración"),
      }));
    },
    [auditar],
  );

  const registrarAuditoria = useCallback<StoreValue["registrarAuditoria"]>(
    (modulo, accion, detalle) => {
      setEstado((prev) => ({ ...prev, auditoria: auditar(prev, modulo, accion, detalle) }));
    },
    [auditar],
  );

  const iniciarSesion = useCallback<StoreValue["iniciarSesion"]>(
    (usuario, password) => {
      const encontrado = estado.usuarios.find(
        (u) => u.usuario.toLowerCase() === usuario.trim().toLowerCase(),
      );
      if (!encontrado) return { ok: false, error: "El usuario no existe." };
      if (!encontrado.activo) return { ok: false, error: "El usuario se encuentra inactivo." };
      if (encontrado.password !== password) return { ok: false, error: "Contraseña incorrecta." };
      setSesion(encontrado);
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(encontrado.id));
      setEstado((prev) => ({
        ...prev,
        auditoria: [
          {
            id: `AU-${Date.now()}`,
            fecha: new Date().toISOString(),
            usuario: encontrado.nombre,
            modulo: "Autenticación",
            accion: "Inicio de sesión",
            detalle: `${encontrado.nombre} inició sesión (${encontrado.rol}).`,
          },
          ...prev.auditoria,
        ],
      }));
      return { ok: true };
    },
    [estado.usuarios],
  );

  const cerrarSesion = useCallback(() => {
    setSesion(null);
    window.localStorage.removeItem(SESSION_KEY);
  }, []);

  const reiniciarDemo = useCallback(() => {
    const nuevo = crearDatosDemo();
    setEstado(nuevo);
  }, []);

  const limpiarDatos = useCallback(() => {
    setEstado((prev) => ({
      ...prev,
      activos: [],
      incidencias: [],
      solicitudes: [],
      mantenimientos: [],
      ips: [],
      auditoria: [],
      config: { ...prev.config, modoDemo: false },
    }));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      estado,
      listo,
      sesion,
      iniciarSesion,
      cerrarSesion,
      crear,
      actualizar,
      eliminar,
      setConfig,
      registrarAuditoria,
      reiniciarDemo,
      limpiarDatos,
    }),
    [
      estado,
      listo,
      sesion,
      iniciarSesion,
      cerrarSesion,
      crear,
      actualizar,
      eliminar,
      setConfig,
      registrarAuditoria,
      reiniciarDemo,
      limpiarDatos,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore debe usarse dentro de StoreProvider");
  return ctx;
}
