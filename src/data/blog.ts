export type Articulo = {
  slug: string;
  titulo: string;
  categoria: string;
  fecha: string;
  resumen: string;
  contenido: string[];
};

export const articulos: Articulo[] = [
  {
    slug: "5-errores-al-empezar-boxeo",
    titulo: "5 errores al empezar boxeo (y cómo corregirlos)",
    categoria: "Consejos de entrenamiento",
    fecha: "12 de julio, 2026",
    resumen:
      "Bajar la guardia, olvidar la respiración y golpear con toda la fuerza desde el primer día. Revisamos los errores más comunes del principiante.",
    contenido: [
      "Todo boxeador empieza igual: con ganas de golpear fuerte y poca paciencia para la técnica. El problema es que los vicios que se instalan en el primer mes cuestan años de corrección.",
      "El primer error es bajar la mano después de golpear. La mano que no golpea siempre vuelve a la mejilla. El segundo es contener la respiración: cada golpe debe salir con una exhalación corta y seca.",
      "El tercero es golpear solo con el brazo. La potencia nace en el pie de apoyo, sube por la cadera y termina en el nudillo. El cuarto es entrenar sin vendas. Y el quinto, el más caro de todos, es querer hacer sparring antes de dominar el desplazamiento.",
      "En Gorilla Combat cada alumno pasa por cuatro semanas de fundamentos antes de subir al ring. No es lentitud: es construir una base que aguante los años.",
    ],
  },
  {
    slug: "tecnica-jab-perfecto",
    titulo: "El jab perfecto: anatomía del golpe más importante",
    categoria: "Técnicas de boxeo",
    fecha: "28 de junio, 2026",
    resumen: "El jab mide, molesta, abre y defiende. Te explicamos cómo construir uno que realmente funcione.",
    contenido: [
      "El jab no busca noquear: busca ordenar el combate. Es la herramienta que define la distancia y prepara todo lo demás.",
      "Sale recto desde la guardia, sin telegrafiar con el hombro ni con la cadera. El puño gira en el último tercio del recorrido y regresa por la misma línea.",
      "Practica tres variantes: jab de medición, jab al cuerpo y jab doble. En clase trabajamos las tres con manoplas y espejo cada semana.",
    ],
  },
  {
    slug: "nutricion-para-peleadores",
    titulo: "Nutrición para peleadores: qué comer antes y después de entrenar",
    categoria: "Nutrición deportiva",
    fecha: "9 de junio, 2026",
    resumen: "Rendir dos horas en el gimnasio empieza en la cocina. Guía práctica de comidas y horarios.",
    contenido: [
      "Dos horas antes del entrenamiento: carbohidrato de digestión media más proteína magra. Arroz, camote o avena con pollo o huevos.",
      "Durante la sesión, hidratación constante. Si la clase supera los 90 minutos, añade electrolitos.",
      "En los 45 minutos siguientes al entrenamiento, la ventana de recuperación: proteína de rápida absorción y carbohidrato para reponer glucógeno.",
      "Y lo más importante: dormir. Ningún suplemento reemplaza siete u ocho horas de sueño.",
    ],
  },
  {
    slug: "torneo-interno-gorilla-2026",
    titulo: "Torneo Interno Gorilla Combat 2026: inscripciones abiertas",
    categoria: "Torneos",
    fecha: "1 de junio, 2026",
    resumen: "Tres disciplinas, cuatro categorías de peso y un solo cinturón por división. Así se vive la casa.",
    contenido: [
      "El torneo interno se realiza en la sede principal e incluye boxeo amateur, Muay Thai y Jiu-Jitsu Gi.",
      "Las inscripciones están abiertas para alumnos con al menos tres meses de asistencia y evaluación médica vigente.",
      "Los ganadores de cada división reciben el cinturón Gorilla y un vale de S/ 300 para la tienda.",
    ],
  },
  {
    slug: "nueva-linea-gorilla-fight-series",
    titulo: "Lanzamiento: nueva línea Gorilla Fight Series",
    categoria: "Lanzamientos de productos",
    fecha: "20 de mayo, 2026",
    resumen: "Guantes, shorts y rashguards diseñados en la academia y probados por nuestros competidores.",
    contenido: [
      "La línea Fight Series nació de un reclamo simple de nuestros alumnos: equipamiento que aguante seis sesiones por semana.",
      "Cada pieza fue probada durante cuatro meses por el equipo de competencia antes de salir a la venta.",
      "Disponible en la tienda online con envío a todo el país y garantía de seis meses por defectos de fabricación.",
    ],
  },
  {
    slug: "como-elegir-guantes",
    titulo: "Cómo elegir tus guantes: onzas, uso y talla",
    categoria: "Consejos de entrenamiento",
    fecha: "5 de mayo, 2026",
    resumen: "12oz, 14oz o 16oz. La elección correcta depende de tu peso y de lo que vas a hacer con ellos.",
    contenido: [
      "Para saco y manoplas, 12oz o 14oz según tu peso corporal. Para sparring, siempre 16oz sin excepciones.",
      "El guante debe ajustar con la venda puesta: si entra suelto, la muñeca queda sin soporte.",
      "Un buen par de guantes dura entre dos y tres años con mantenimiento simple: airearlos después de cada sesión y no dejarlos dentro de la mochila.",
    ],
  },
];