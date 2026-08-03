export type Plan = {
  id: string;
  nombre: string;
  emoji: string;
  descripcion: string;
  beneficios: string[];
  horarios: string[];
  niveles: string[];
  precio: number;
  precioLabel: string;
};

export const planes: Plan[] = [
  {
    id: "boxeo",
    nombre: "Boxeo",
    emoji: "🥊",
    descripcion:
      "Programa completo de boxeo: fundamentos, footwork, combinaciones, defensa y sparring controlado con supervisión permanente.",
    beneficios: [
      "Técnica de golpeo y guardia desde cero",
      "Acondicionamiento cardiovascular intenso",
      "Trabajo de manoplas 1 a 1 con el coach",
      "Sparring progresivo y seguro",
    ],
    horarios: ["Lun / Mié / Vie · 6:00 - 8:00 am", "Lun a Vie · 7:00 - 9:00 pm", "Sáb · 9:00 - 11:00 am"],
    niveles: ["Principiante", "Intermedio", "Avanzado"],
    precio: 180,
    precioLabel: "S/ 180 / mes",
  },
  {
    id: "mma",
    nombre: "MMA",
    emoji: "🥋",
    descripcion:
      "Artes marciales mixtas integrando golpeo, clinch, derribos y suelo. El programa más completo de la academia.",
    beneficios: [
      "Striking + grappling en un solo programa",
      "Trabajo de jaula y transiciones",
      "Preparación física específica de combate",
      "Ruta hacia competencia amateur",
    ],
    horarios: ["Mar / Jue · 7:00 - 9:00 pm", "Sáb · 11:00 am - 1:00 pm"],
    niveles: ["Intermedio", "Avanzado"],
    precio: 220,
    precioLabel: "S/ 220 / mes",
  },
  {
    id: "muay-thai",
    nombre: "Muay Thai",
    emoji: "🦵",
    descripcion:
      "El arte de las ocho extremidades: puños, codos, rodillas y patadas con acondicionamiento tailandés tradicional.",
    beneficios: [
      "Patadas, rodillas y codos con técnica real",
      "Clinch tailandés y control de postura",
      "Quema calórica alta por sesión",
      "Clases grupales con energía de equipo",
    ],
    horarios: ["Lun / Mié / Vie · 8:00 - 10:00 pm", "Sáb · 8:00 - 10:00 am"],
    niveles: ["Principiante", "Intermedio", "Avanzado"],
    precio: 190,
    precioLabel: "S/ 190 / mes",
  },
  {
    id: "jiu-jitsu",
    nombre: "Jiu-Jitsu",
    emoji: "🥋",
    descripcion:
      "Jiu-Jitsu brasileño con y sin kimono: control, guardias, pases, raspadas y sumisiones con metodología por grados.",
    beneficios: [
      "Defensa personal aplicada al suelo",
      "Sistema de grados y evaluaciones",
      "Clases Gi y No-Gi incluidas",
      "Bajo impacto, apto para todas las edades",
    ],
    horarios: ["Mar / Jue · 6:00 - 8:00 am", "Mar / Jue · 8:00 - 10:00 pm", "Dom · 10:00 am - 12:00 pm"],
    niveles: ["Principiante", "Intermedio", "Avanzado"],
    precio: 200,
    precioLabel: "S/ 200 / mes",
  },
];