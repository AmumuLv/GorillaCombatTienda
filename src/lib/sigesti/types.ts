// Tipos de dominio de SIGESTI CASMA.
// La estructura replica el modelo relacional previsto (users, areas, assets,
// incidents, requests, maintenance, ip_addresses, audit_logs, thesis_metrics)
// para permitir una migración posterior a una base de datos SQL.

export type Rol = "Administrador" | "Técnico" | "Supervisor" | "Solicitante";

export type Prioridad = "Baja" | "Media" | "Alta" | "Crítica";

export type EstadoIncidencia =
  | "Nueva"
  | "Asignada"
  | "En proceso"
  | "En espera"
  | "Resuelta"
  | "Cerrada";

export type CategoriaIncidencia =
  | "Hardware"
  | "Software"
  | "Red"
  | "Impresoras"
  | "Contraseñas"
  | "Sistemas"
  | "Otros";

export type EstadoActivo =
  | "Operativo"
  | "En mantenimiento"
  | "En reparación"
  | "Inoperativo"
  | "Dado de baja";

export type TipoActivo =
  | "PC"
  | "Laptop"
  | "Monitor"
  | "Impresora"
  | "Teclado"
  | "Mouse"
  | "UPS"
  | "Switch"
  | "Router"
  | "Access Point"
  | "Servidor"
  | "Otros";

export type TipoMantenimiento = "Preventivo" | "Correctivo";

export type EstadoMantenimiento =
  | "Programado"
  | "En proceso"
  | "Realizado"
  | "Vencido"
  | "Cancelado";

export type EstadoIp = "Disponible" | "Asignada" | "Reservada" | "Bloqueada";

export type TipoSolicitud =
  | "Cambio de contraseña"
  | "Instalación de software"
  | "Instalación de impresora"
  | "Configuración de red"
  | "Creación de usuario"
  | "Soporte general"
  | "Mantenimiento"
  | "Otros";

export type EstadoSolicitud = "Pendiente" | "En proceso" | "Atendida" | "Rechazada";

export interface Area {
  id: string;
  nombre: string;
  responsable: string;
  ubicacion: string;
  telefono: string;
  activa: boolean;
  createdAt: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  dni: string;
  areaId: string;
  cargo: string;
  correo: string;
  telefono: string;
  usuario: string;
  password: string; // Demo: en producción se almacena con hash (bcrypt) en el servidor.
  rol: Rol;
  activo: boolean;
  createdAt: string;
}

export interface Activo {
  id: string;
  codigo: string;
  codigoPatrimonial: string;
  serie: string;
  tipo: TipoActivo;
  marca: string;
  modelo: string;
  descripcion: string;
  procesador: string;
  ram: string;
  almacenamiento: string;
  so: string;
  ip: string;
  mac: string;
  ubicacion: string;
  areaId: string;
  responsableId: string;
  fechaAdquisicion: string;
  estado: EstadoActivo;
  garantia: string;
  observaciones: string;
  createdAt: string;
}

export interface HistorialItem {
  fecha: string;
  usuario: string;
  accion: string;
  comentario: string;
}

export interface Incidencia {
  id: string;
  codigo: string;
  fechaRegistro: string;
  solicitanteId: string;
  areaId: string;
  categoria: CategoriaIncidencia;
  subcategoria: string;
  descripcion: string;
  prioridad: Prioridad;
  tecnicoId: string;
  activoId: string;
  estado: EstadoIncidencia;
  fechaInicio: string | null;
  fechaAtencion: string | null;
  fechaCierre: string | null;
  solucion: string;
  observaciones: string;
  registroCompleto: boolean; // usado por el Indicador 2
  historial: HistorialItem[];
}

export interface Solicitud {
  id: string;
  codigo: string;
  fecha: string;
  solicitanteId: string;
  areaId: string;
  tipo: TipoSolicitud;
  descripcion: string;
  prioridad: Prioridad;
  responsableId: string;
  estado: EstadoSolicitud;
  fechaCierre: string | null;
}

export interface Mantenimiento {
  id: string;
  codigo: string;
  activoId: string;
  tipo: TipoMantenimiento;
  fechaProgramada: string;
  fechaRealizada: string | null;
  tecnicoId: string;
  actividades: string;
  materiales: string;
  costo: number;
  estado: EstadoMantenimiento;
  observaciones: string;
}

export interface DireccionIp {
  id: string;
  ip: string;
  mac: string;
  activoId: string;
  usuarioId: string;
  areaId: string;
  ubicacion: string;
  tipoDispositivo: string;
  fechaAsignacion: string | null;
  estado: EstadoIp;
  observaciones: string;
  historial: HistorialItem[];
}

export interface AuditLog {
  id: string;
  fecha: string;
  usuario: string;
  modulo: string;
  accion: string;
  detalle: string;
}

export interface MetricaTesis {
  id: string;
  nombre: string;
  unidad: string;
  antes: number;
  meta: number;
  descripcion: string;
  menorEsMejor: boolean;
}

export interface Configuracion {
  entidad: string;
  sistema: string;
  responsableTI: string;
  modoDemo: boolean;
  slaHoras: number;
}

export interface EstadoApp {
  areas: Area[];
  usuarios: Usuario[];
  activos: Activo[];
  incidencias: Incidencia[];
  solicitudes: Solicitud[];
  mantenimientos: Mantenimiento[];
  ips: DireccionIp[];
  auditoria: AuditLog[];
  metricas: MetricaTesis[];
  config: Configuracion;
}
