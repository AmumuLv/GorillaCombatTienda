import guantesBoxeo from "@/assets/prod-guantes-boxeo.jpg";
import vendas from "@/assets/prod-vendas.jpg";
import guantesMma from "@/assets/prod-guantes-mma.jpg";
import gi from "@/assets/prod-gi.jpg";
import ropa from "@/assets/prod-ropa.jpg";
import saco from "@/assets/prod-saco.jpg";
import rashguard from "@/assets/prod-rashguard.jpg";

export type Categoria = "boxeo" | "mma" | "jiujitsu" | "ropa";

export type Producto = {
  id: string;
  nombre: string;
  categoria: Categoria;
  subcategoria: string;
  precio: number;
  precioAntes?: number;
  stock: number;
  descripcion: string;
  imagen: string;
  destacado?: boolean;
};

export const categorias: { id: Categoria; nombre: string; icono: string }[] = [
  { id: "boxeo", nombre: "Boxeo", icono: "🥊" },
  { id: "mma", nombre: "MMA", icono: "🥋" },
  { id: "jiujitsu", nombre: "Jiu-Jitsu", icono: "🥋" },
  { id: "ropa", nombre: "Ropa Gorilla Combat", icono: "👕" },
];

export const productos: Producto[] = [
  {
    id: "gc-guantes-pro",
    nombre: "Guantes de Boxeo Pro 16oz",
    categoria: "boxeo",
    subcategoria: "Guantes",
    precio: 249,
    precioAntes: 299,
    stock: 18,
    descripcion:
      "Guantes de cuero sintético premium con doble capa de espuma y cierre de velcro reforzado. Ideales para sparring y saco.",
    imagen: guantesBoxeo,
    destacado: true,
  },
  {
    id: "gc-guantes-entreno",
    nombre: "Guantes de Entrenamiento 12oz",
    categoria: "boxeo",
    subcategoria: "Guantes",
    precio: 179,
    stock: 25,
    descripcion: "Modelo ligero para trabajo de velocidad, manoplas y técnica diaria.",
    imagen: guantesBoxeo,
  },
  {
    id: "gc-vendas",
    nombre: "Vendas Elásticas 4.5m (par)",
    categoria: "boxeo",
    subcategoria: "Vendas",
    precio: 39,
    stock: 60,
    descripcion: "Vendas semi elásticas con pulgar y velcro de sujeción firme. Protegen muñeca y nudillos.",
    imagen: vendas,
    destacado: true,
  },
  {
    id: "gc-bucal",
    nombre: "Bucal Gel Doble Capa",
    categoria: "boxeo",
    subcategoria: "Bucales",
    precio: 45,
    stock: 40,
    descripcion: "Bucal termomoldeable con estuche ventilado. Máxima absorción de impacto.",
    imagen: vendas,
  },
  {
    id: "gc-casco",
    nombre: "Casco de Sparring Full Face",
    categoria: "boxeo",
    subcategoria: "Cascos",
    precio: 289,
    stock: 9,
    descripcion: "Protección de pómulos, frente y mentón con visión periférica amplia.",
    imagen: guantesBoxeo,
  },
  {
    id: "gc-saco",
    nombre: "Saco de Boxeo 1.20m Relleno",
    categoria: "boxeo",
    subcategoria: "Sacos de boxeo",
    precio: 649,
    precioAntes: 749,
    stock: 6,
    descripcion: "Saco profesional con cadena giratoria, cuerpo reforzado y relleno de alta densidad.",
    imagen: saco,
    destacado: true,
  },
  {
    id: "gc-manoplas",
    nombre: "Manoplas Curvas Coach (par)",
    categoria: "boxeo",
    subcategoria: "Manoplas",
    precio: 219,
    stock: 12,
    descripcion: "Manoplas curvas con absorción reforzada para rondas largas de coacheo.",
    imagen: guantesBoxeo,
  },
  {
    id: "gc-protector-boxeo",
    nombre: "Protector Inguinal Reforzado",
    categoria: "boxeo",
    subcategoria: "Protectores",
    precio: 89,
    stock: 22,
    descripcion: "Coquilla con banda elástica y acolchado abdominal para sparring intenso.",
    imagen: vendas,
  },
  {
    id: "gc-guantes-mma",
    nombre: "Guantes MMA 4oz Competición",
    categoria: "mma",
    subcategoria: "Guantes MMA",
    precio: 159,
    stock: 20,
    descripcion: "Guantes de dedo abierto con muñequera de velcro y palma antideslizante.",
    imagen: guantesMma,
    destacado: true,
  },
  {
    id: "gc-rashguard-mma",
    nombre: "Rashguard Manga Larga Gorilla",
    categoria: "mma",
    subcategoria: "Rashguards",
    precio: 129,
    stock: 30,
    descripcion: "Tela compresiva de secado rápido con costuras planas y protección antibacterial.",
    imagen: rashguard,
    destacado: true,
  },
  {
    id: "gc-shorts-mma",
    nombre: "Shorts MMA Fight Series",
    categoria: "mma",
    subcategoria: "Shorts",
    precio: 109,
    stock: 26,
    descripcion: "Corte elástico de cuatro vías con cierre de velcro y cordón interno.",
    imagen: ropa,
  },
  {
    id: "gc-espinilleras",
    nombre: "Espinilleras Muay Thai Pro",
    categoria: "mma",
    subcategoria: "Espinilleras",
    precio: 199,
    precioAntes: 239,
    stock: 14,
    descripcion: "Espinilleras anatómicas con doble correa y empeine reforzado.",
    imagen: guantesMma,
  },
  {
    id: "gc-protector-mma",
    nombre: "Set de Protectores MMA",
    categoria: "mma",
    subcategoria: "Protectores",
    precio: 149,
    stock: 11,
    descripcion: "Incluye coquilla, coderas y protección de antebrazo para entrenamiento completo.",
    imagen: guantesMma,
  },
  {
    id: "gc-gi-a2",
    nombre: "Gi Jiu-Jitsu Competition A2",
    categoria: "jiujitsu",
    subcategoria: "Gis",
    precio: 449,
    precioAntes: 520,
    stock: 8,
    descripcion: "Kimono trenzado 550gsm preencogido, cuello EVA y refuerzos en rodillas.",
    imagen: gi,
    destacado: true,
  },
  {
    id: "gc-gi-a1",
    nombre: "Gi Jiu-Jitsu Light A1",
    categoria: "jiujitsu",
    subcategoria: "Gis",
    precio: 379,
    stock: 10,
    descripcion: "Kimono ligero ideal para clima cálido y entrenamiento diario.",
    imagen: gi,
  },
  {
    id: "gc-cinturon",
    nombre: "Cinturón BJJ Algodón Premium",
    categoria: "jiujitsu",
    subcategoria: "Cinturones",
    precio: 79,
    stock: 35,
    descripcion: "Cinturón de algodón con ocho líneas de costura y barra de rango.",
    imagen: gi,
  },
  {
    id: "gc-rashguard-bjj",
    nombre: "Rashguard No-Gi Ranked",
    categoria: "jiujitsu",
    subcategoria: "Rashguards",
    precio: 135,
    stock: 19,
    descripcion: "Diseño por grado con paneles laterales elásticos y silicona antideslizante.",
    imagen: rashguard,
  },
  {
    id: "gc-shorts-bjj",
    nombre: "Shorts No-Gi Grappling",
    categoria: "jiujitsu",
    subcategoria: "Shorts",
    precio: 99,
    stock: 21,
    descripcion: "Sin bolsillos ni cierres metálicos, aptos para competencia.",
    imagen: ropa,
  },
  {
    id: "gc-polo",
    nombre: "Polo Personalizado Gorilla",
    categoria: "ropa",
    subcategoria: "Polos personalizados",
    precio: 69,
    stock: 50,
    descripcion: "Algodón peinado 20/1 con estampado del escudo Gorilla Combat y nombre opcional.",
    imagen: ropa,
    destacado: true,
  },
  {
    id: "gc-polera",
    nombre: "Polera Training Dry-Fit",
    categoria: "ropa",
    subcategoria: "Poleras",
    precio: 89,
    stock: 32,
    descripcion: "Tejido técnico transpirable para entrenamiento y competencia.",
    imagen: ropa,
  },
  {
    id: "gc-casaca",
    nombre: "Casaca Gorilla Team",
    categoria: "ropa",
    subcategoria: "Casacas",
    precio: 219,
    precioAntes: 259,
    stock: 15,
    descripcion: "Casaca cortaviento con forro interior y logo bordado en rojo.",
    imagen: ropa,
  },
  {
    id: "gc-short-gym",
    nombre: "Short Gorilla Combat",
    categoria: "ropa",
    subcategoria: "Shorts",
    precio: 79,
    stock: 28,
    descripcion: "Short deportivo liviano con bolsillo lateral y cintura elástica.",
    imagen: ropa,
  },
  {
    id: "gc-gorra",
    nombre: "Gorra Snapback Escudo",
    categoria: "ropa",
    subcategoria: "Gorras",
    precio: 59,
    stock: 44,
    descripcion: "Gorra estructurada con escudo bordado y cierre regulable.",
    imagen: ropa,
  },
  {
    id: "gc-mochila",
    nombre: "Mochila Fight Gear 35L",
    categoria: "ropa",
    subcategoria: "Mochilas",
    precio: 169,
    stock: 13,
    descripcion: "Compartimento ventilado para guantes, porta botella y espalda acolchada.",
    imagen: ropa,
  },
  {
    id: "gc-botella",
    nombre: "Botella Deportiva 1L",
    categoria: "ropa",
    subcategoria: "Botellas deportivas",
    precio: 39,
    stock: 70,
    descripcion: "Botella libre de BPA con tapa de flujo rápido y marcado de hidratación.",
    imagen: ropa,
  },
];

export const subcategoriasPorCategoria = (cat: Categoria) =>
  Array.from(new Set(productos.filter((p) => p.categoria === cat).map((p) => p.subcategoria)));

export const formatPEN = (valor: number) =>
  new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(valor);