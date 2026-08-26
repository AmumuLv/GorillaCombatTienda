// Generador de DATOS DEMO. No representan información real de ninguna entidad.
import type {
  Activo,
  Area,
  CategoriaIncidencia,
  DireccionIp,
  EstadoApp,
  EstadoIncidencia,
  Incidencia,
  Mantenimiento,
  Prioridad,
  Solicitud,
  TipoActivo,
  Usuario,
} from "./types";

const dias = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};
const enDias = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
};
const masHoras = (iso: string, h: number) =>
  new Date(new Date(iso).getTime() + h * 3600_000).toISOString();

const NOMBRES_AREA = [
  "Administración",
  "Recursos Humanos",
  "Tesorería",
  "Contabilidad",
  "Logística",
  "Gerencia Municipal",
  "Informática y Comunicaciones",
  "Registro Civil",
];

const PERSONAS = [
  "Ana Ríos",
  "Luis Paredes",
  "Carmen Vega",
  "Jorge Salinas",
  "María Chávez",
  "Pedro Núñez",
  "Rosa Medina",
  "Diego Ramos",
  "Elena Castro",
  "Iván Torres",
];

const MARCAS = ["HP", "Lenovo", "Dell", "Asus", "Epson", "Canon", "TP-Link", "APC"];
const TIPOS: TipoActivo[] = [
  "PC",
  "Laptop",
  "Monitor",
  "Impresora",
  "UPS",
  "Switch",
  "Router",
  "Access Point",
  "Servidor",
];

const CATEGORIAS: CategoriaIncidencia[] = [
  "Hardware",
  "Software",
  "Red",
  "Impresoras",
  "Contraseñas",
  "Sistemas",
  "Otros",
];

const PRIORIDADES: Prioridad[] = ["Baja", "Media", "Alta", "Crítica"];
const ESTADOS: EstadoIncidencia[] = [
  "Nueva",
  "Asignada",
  "En proceso",
  "En espera",
  "Resuelta",
  "Cerrada",
];

const PROBLEMAS: Record<CategoriaIncidencia, string> = {
  Hardware: "Equipo no enciende / falla de disco duro",
  Software: "Ofimática no abre archivos del sistema",
  Red: "Sin conexión a la red institucional",
  Impresoras: "Impresora no responde al envío de trabajos",
  Contraseñas: "Solicitud de restablecimiento de contraseña",
  Sistemas: "Error al acceder al sistema de trámite documentario",
  Otros: "Consulta general de soporte técnico",
};

export function crearDatosDemo(): EstadoApp {
  const areas: Area[] = NOMBRES_AREA.map((nombre, i) => ({
    id: `AR-${i + 1}`,
    nombre,
    responsable: PERSONAS[i % PERSONAS.length]!,
    ubicacion: `Piso ${(i % 3) + 1} - Oficina ${100 + i}`,
    telefono: `043-4${String(10000 + i * 7).slice(0, 5)}`,
    activa: true,
    createdAt: dias(300),
  }));

  const usuarios: Usuario[] = [
    {
      id: "US-1",
      nombre: "Administrador Demo",
      dni: "70000001",
      areaId: "AR-7",
      cargo: "Jefe de Informática",
      correo: "admin@demo.local",
      telefono: "999000001",
      usuario: "admin",
      password: "admin123",
      rol: "Administrador",
      activo: true,
      createdAt: dias(300),
    },
    {
      id: "US-2",
      nombre: "Técnico Demo 01",
      dni: "70000002",
      areaId: "AR-7",
      cargo: "Soporte Técnico",
      correo: "tecnico@demo.local",
      telefono: "999000002",
      usuario: "tecnico",
      password: "tecnico123",
      rol: "Técnico",
      activo: true,
      createdAt: dias(280),
    },
    {
      id: "US-3",
      nombre: "Supervisor Demo",
      dni: "70000003",
      areaId: "AR-6",
      cargo: "Supervisor de Procesos",
      correo: "supervisor@demo.local",
      telefono: "999000003",
      usuario: "supervisor",
      password: "supervisor123",
      rol: "Supervisor",
      activo: true,
      createdAt: dias(260),
    },
  ];

  for (let i = 4; i <= 10; i++) {
    const persona = PERSONAS[(i + 2) % PERSONAS.length]!;
    usuarios.push({
      id: `US-${i}`,
      nombre: persona,
      dni: `7000000${i}`,
      areaId: `AR-${(i % 8) + 1}`,
      cargo: i % 2 === 0 ? "Asistente administrativo" : "Especialista",
      correo: `usuario${i}@demo.local`,
      telefono: `9990000${i}`,
      usuario: `usuario${i}`,
      password: "demo1234",
      rol: i === 4 ? "Técnico" : "Solicitante",
      activo: true,
      createdAt: dias(200 - i),
    });
  }

  const tecnicos = usuarios.filter((u) => u.rol === "Técnico");

  const activos: Activo[] = Array.from({ length: 30 }, (_, i) => {
    const tipo = TIPOS[i % TIPOS.length]!;
    const areaId = `AR-${(i % 8) + 1}`;
    const estado =
      i % 11 === 0
        ? "En reparación"
        : i % 13 === 0
          ? "Inoperativo"
          : i % 17 === 0
            ? "En mantenimiento"
            : "Operativo";
    return {
      id: `AC-${i + 1}`,
      codigo: `${tipo === "PC" ? "PC" : "EQ"}-${String(i + 1).padStart(3, "0")}`,
      codigoPatrimonial: `746${String(100000 + i * 37)}`,
      serie: `SN-${String(88000 + i * 13)}`,
      tipo,
      marca: MARCAS[i % MARCAS.length]!,
      modelo: `MD-${1000 + i}`,
      descripcion: `${tipo} asignado a ${areas.find((a) => a.id === areaId)?.nombre}`,
      procesador: tipo === "PC" || tipo === "Laptop" ? "Intel Core i5" : "-",
      ram: tipo === "PC" || tipo === "Laptop" ? "8 GB" : "-",
      almacenamiento: tipo === "PC" || tipo === "Laptop" ? "SSD 480 GB" : "-",
      so: tipo === "PC" || tipo === "Laptop" ? "Windows 10 Pro" : "-",
      ip: `192.168.0.${20 + i}`,
      mac: `A4:5E:60:${String(10 + i).padStart(2, "0")}:B2:${String(20 + i).padStart(2, "0")}`,
      ubicacion: `Piso ${(i % 3) + 1} - Oficina ${100 + (i % 8)}`,
      areaId,
      responsableId: usuarios[i % usuarios.length]!.id,
      fechaAdquisicion: dias(400 + i * 10).slice(0, 10),
      estado,
      garantia: i % 4 === 0 ? "Vigente" : "Vencida",
      observaciones: estado === "Operativo" ? "" : "Requiere evaluación técnica.",
      createdAt: dias(400 + i * 10),
    };
  });

  const incidencias: Incidencia[] = Array.from({ length: 20 }, (_, i) => {
    const categoria = CATEGORIAS[i % CATEGORIAS.length]!;
    const estado = ESTADOS[i % ESTADOS.length]!;
    const fechaRegistro = dias(45 - i * 2);
    const cerrada = estado === "Cerrada" || estado === "Resuelta";
    const horas = 0.4 + (i % 7) * 0.35;
    const tecnico = tecnicos[i % tecnicos.length]!;
    const fechaInicio = estado === "Nueva" ? null : masHoras(fechaRegistro, 0.2);
    const fechaCierre = cerrada ? masHoras(fechaRegistro, horas) : null;
    return {
      id: `IN-${i + 1}`,
      codigo: `INC-${String(i + 1).padStart(4, "0")}`,
      fechaRegistro,
      solicitanteId: usuarios[(i + 3) % usuarios.length]!.id,
      areaId: `AR-${(i % 8) + 1}`,
      categoria,
      subcategoria: categoria === "Red" ? "Conectividad" : "General",
      descripcion: PROBLEMAS[categoria],
      prioridad: PRIORIDADES[i % PRIORIDADES.length]!,
      tecnicoId: estado === "Nueva" ? "" : tecnico.id,
      activoId: activos[i % activos.length]!.id,
      estado,
      fechaInicio,
      fechaAtencion: cerrada ? masHoras(fechaRegistro, horas * 0.7) : fechaInicio,
      fechaCierre,
      solucion: cerrada ? "Se aplicó el procedimiento estándar de atención." : "",
      observaciones: "",
      registroCompleto: i % 9 !== 0,
      historial: [
        {
          fecha: fechaRegistro,
          usuario: "Administrador Demo",
          accion: "Registrada",
          comentario: "Incidencia registrada en el sistema.",
        },
        ...(estado === "Nueva"
          ? []
          : [
              {
                fecha: fechaInicio!,
                usuario: tecnico.nombre,
                accion: "Asignada",
                comentario: `Asignada a ${tecnico.nombre}.`,
              },
            ]),
        ...(cerrada
          ? [
              {
                fecha: fechaCierre!,
                usuario: tecnico.nombre,
                accion: "Cerrada",
                comentario: "Atención concluida y validada con el usuario.",
              },
            ]
          : []),
      ],
    };
  });

  const solicitudes: Solicitud[] = Array.from({ length: 10 }, (_, i) => {
    const tipos = [
      "Cambio de contraseña",
      "Instalación de software",
      "Instalación de impresora",
      "Configuración de red",
      "Creación de usuario",
      "Soporte general",
      "Mantenimiento",
      "Otros",
    ] as const;
    const fecha = dias(25 - i * 2);
    const estado = (["Pendiente", "En proceso", "Atendida", "Atendida"] as const)[i % 4]!;
    return {
      id: `SO-${i + 1}`,
      codigo: `SOL-${String(i + 1).padStart(4, "0")}`,
      fecha,
      solicitanteId: usuarios[(i + 4) % usuarios.length]!.id,
      areaId: `AR-${(i % 8) + 1}`,
      tipo: tipos[i % tipos.length]!,
      descripcion: "Solicitud registrada por el área usuaria.",
      prioridad: PRIORIDADES[i % PRIORIDADES.length]!,
      responsableId: tecnicos[i % tecnicos.length]!.id,
      estado,
      fechaCierre: estado === "Atendida" ? masHoras(fecha, 5) : null,
    };
  });

  const mantenimientos: Mantenimiento[] = Array.from({ length: 15 }, (_, i) => {
    const realizado = i % 3 !== 2;
    const vencido = !realizado && i % 5 === 2;
    return {
      id: `MT-${i + 1}`,
      codigo: `MNT-${String(i + 1).padStart(4, "0")}`,
      activoId: activos[i % activos.length]!.id,
      tipo: i % 3 === 0 ? "Correctivo" : "Preventivo",
      fechaProgramada: (vencido ? dias(10 + i) : realizado ? dias(20 - i) : enDias(5 + i)).slice(
        0,
        10,
      ),
      fechaRealizada: realizado ? dias(19 - i).slice(0, 10) : null,
      tecnicoId: tecnicos[i % tecnicos.length]!.id,
      actividades: "Limpieza interna, revisión de componentes y actualización de software.",
      materiales: "Aire comprimido, pasta térmica, franela.",
      costo: 20 + i * 5,
      estado: realizado ? "Realizado" : vencido ? "Vencido" : "Programado",
      observaciones: "",
    };
  });

  const ips: DireccionIp[] = Array.from({ length: 30 }, (_, i) => {
    const asignada = i < 18;
    const reservada = i >= 18 && i < 22;
    const bloqueada = i >= 22 && i < 24;
    const activo = activos[i % activos.length]!;
    return {
      id: `IP-${i + 1}`,
      ip: `192.168.0.${20 + i}`,
      mac: asignada ? activo.mac : "",
      activoId: asignada ? activo.id : "",
      usuarioId: asignada ? usuarios[i % usuarios.length]!.id : "",
      areaId: asignada ? activo.areaId : "",
      ubicacion: asignada ? activo.ubicacion : "",
      tipoDispositivo: asignada ? activo.tipo : "",
      fechaAsignacion: asignada ? dias(100 - i) : null,
      estado: asignada ? "Asignada" : reservada ? "Reservada" : bloqueada ? "Bloqueada" : "Disponible",
      observaciones: bloqueada ? "Bloqueada por política de seguridad." : "",
      historial: [],
    };
  });

  return {
    areas,
    usuarios,
    activos,
    incidencias,
    solicitudes,
    mantenimientos,
    ips,
    auditoria: [
      {
        id: "AU-1",
        fecha: dias(1),
        usuario: "Administrador Demo",
        modulo: "Sistema",
        accion: "Carga de datos demo",
        detalle: "Se cargaron datos de demostración para pruebas del prototipo.",
      },
    ],
    metricas: [
      {
        id: "M1",
        nombre: "Tiempo promedio de atención",
        unidad: "min",
        antes: 42,
        meta: 25,
        descripcion: "Tiempo transcurrido entre el registro y el cierre de una incidencia.",
        menorEsMejor: true,
      },
      {
        id: "M2",
        nombre: "Incidencias correctamente registradas",
        unidad: "%",
        antes: 70,
        meta: 100,
        descripcion: "Incidencias con todos los campos obligatorios completos.",
        menorEsMejor: false,
      },
      {
        id: "M3",
        nombre: "Cumplimiento de mantenimientos",
        unidad: "%",
        antes: 55,
        meta: 90,
        descripcion: "Mantenimientos realizados sobre los mantenimientos programados.",
        menorEsMejor: false,
      },
      {
        id: "M4",
        nombre: "Activos correctamente registrados",
        unidad: "%",
        antes: 68,
        meta: 100,
        descripcion: "Activos con ficha completa sobre el total identificado.",
        menorEsMejor: false,
      },
    ],
    config: {
      entidad: "Municipalidad Provincial de Casma",
      sistema: "SIGESTI CASMA",
      responsableTI: "Área de Informática y Comunicaciones",
      modoDemo: true,
      slaHoras: 4,
    },
  };
}
