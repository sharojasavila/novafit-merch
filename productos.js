/* ==========================================================
   NOVAFIT · CATÁLOGO DE MERCH
   ----------------------------------------------------------
   Este es el ÚNICO archivo que necesitas tocar para:
   - cambiar las tallas disponibles  -> "disponibles"
   - cambiar precios                 -> "precio"
   Las TALLAS DISPONIBLES se actualizan solas desde
   andeslandoutdoor.cl (archivo stock.js, generado por
   actualizar_stock.py a las 8:00 y 20:00). Se busca por
   "buscar" (si existe) o por "codigo".
   "disponibles" aquí es solo el respaldo si stock.js no existe.
   ========================================================== */

window.NOVAFIT_CONFIG = {
  // Correo donde llegan los pedidos
  correoPedidos: "novafitpm@gmail.com",
  // Receptor propio de pedidos (Google Apps Script de Novafit): guarda en planilla y envía el correo.
  // Vacío = se usa solo FormSubmit.
  urlPedidos: "https://script.google.com/macros/s/AKfycbwjQyqVZVGRPUI-D7bPyGBM_j0oI1BIBoZtv8UFfAnfAZ7P5GuYaf4kNdY8lns7-DbFnQ/exec",
  // WhatsApp de Novafit (solo números, con código de país, ej: 56912345678)
  // El cliente envía su pedido a este número y le queda la copia en su WhatsApp.
  whatsappNovafit: "56985462848",
};

window.NOVAFIT_PRODUCTOS = [
  {
    id: "poleron-oversize",
    nombre: "Polerón Oversize Unisex",
    categoria: "Unisex",
    precio: 27990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/21.jpg", codigo: "PLNCANG1030UNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "poleron-clasico",
    nombre: "Polerón Clásico Unisex",
    categoria: "Unisex",
    precio: 22990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: false,
    ajuste: "contain",
    variantes: [
      { color: "Negro",   hex: "#1C1C1B", foto: "fotos/22.jpg", codigo: "PLNCANGUAA", buscar: "PLNCANGUNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Grafito", hex: "#3F3F3E", foto: "fotos/22.jpg", codigo: "PLNCANGUAA", buscar: "PLNCANGUGO", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Blanco",  hex: "#F7F7F5", foto: "fotos/22.jpg", codigo: "PLNCANGUAA", buscar: "PLNCANGUBL", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "polera-oversize",
    nombre: "Polera Algodón Oversize Unisex",
    categoria: "Unisex",
    precio: 19990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Negro",  hex: "#1C1C1B", foto: "fotos/5.jpg", codigo: "POLALGMC50102UNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Blanco", hex: "#F7F7F5", foto: "fotos/7.jpg", codigo: "POLALGMC50102UBL", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "polera-acid",
    nombre: "Polera Algodón Acid Oversize Unisex",
    categoria: "Unisex",
    precio: 24990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Grafito", hex: "#3F3F3E", foto: "fotos/6.jpg", codigo: "POLALGAW50103UGOM", buscar: "POLALGAW50103UGO", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "buzo-algodon",
    nombre: "Buzo Algodón Unisex",
    categoria: "Unisex",
    precio: 18990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: false,
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/2.jpg", codigo: "BUZALG1019UNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "polera-mc-dryfit-hombre",
    nombre: "Polera Manga Corta Dry Fit Hombre",
    categoria: "Hombre",
    precio: 15990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Negro",   hex: "#1C1C1B", foto: "fotos/11.jpg", codigo: "POLDFMC10151HLNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Grafito", hex: "#3F3F3E", foto: "fotos/13.jpg", codigo: "POLDFMC10161HJGO", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Blanco",  hex: "#F7F7F5", foto: "fotos/12.jpg", codigo: "POLDFMC10151HLBL", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "polera-ml-dryfit-hombre",
    nombre: "Polera Manga Larga Dry Fit Hombre",
    categoria: "Hombre",
    precio: 16990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/14.jpg", codigo: "POLDFML01HLNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "musculosa-dryfit-hombre",
    nombre: "Musculosa Dry Fit Hombre",
    categoria: "Hombre",
    precio: 17990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: true,
    variantes: [
      { color: "Negro",  hex: "#1C1C1B", foto: "fotos/18.jpg", codigo: "POLDFSM10601HLNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Gris",   hex: "#7A7A79", foto: "fotos/19.jpg", codigo: "POLDFSM10601HLNG", buscar: "POLDFSM10601HLGC", disponibles: ["S", "M", "L", "XL", "XXL"] },
      { color: "Blanco", hex: "#F7F7F5", foto: "fotos/20.jpg", codigo: "POLDFSM10601HLBL", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "short-running-hombre",
    nombre: "Short Running Hombre",
    categoria: "Hombre",
    precio: 24990,
    tallas: ["S", "M", "L", "XL", "XXL"],
    espalda: false,
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/3.jpg", codigo: "SHO10704runHNGM", buscar: "SHO10704runHNG", disponibles: ["S", "M", "L", "XL", "XXL"] },
    ],
  },
  {
    id: "polera-mc-dryfit-mujer",
    nombre: "Polera Manga Corta Dry Fit Mujer",
    categoria: "Mujer",
    precio: 15990,
    tallas: ["XS", "S", "M", "L", "XL"],
    espalda: true,
    variantes: [
      { color: "Negro",   hex: "#1C1C1B", foto: "fotos/8.jpg",  codigo: "POLDFMC20151MLNG", disponibles: ["XS", "S", "M", "L", "XL"] },
      { color: "Grafito", hex: "#3F3F3E", foto: "fotos/9.jpg",  codigo: "POLDFMC20161MJGO", disponibles: ["XS", "S", "M", "L", "XL"] },
      { color: "Blanco",  hex: "#F7F7F5", foto: "fotos/10.jpg", codigo: "POLDFMC20161MJGO", buscar: "POLDFMC20151MLBL", disponibles: ["XS", "S", "M", "L", "XL"] },
    ],
  },
  {
    id: "polera-ml-dryfit-mujer",
    nombre: "Polera Manga Larga Dry Fit Mujer",
    categoria: "Mujer",
    precio: 16990,
    tallas: ["XS", "S", "M", "L", "XL"],
    espalda: true,
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/15.jpg", codigo: "POLDFML01MLNG", disponibles: ["XS", "S", "M", "L", "XL"] },
    ],
  },
  {
    id: "musculosa-dryfit-mujer",
    nombre: "Musculosa Dry Fit Mujer",
    categoria: "Mujer",
    precio: 15990,
    tallas: ["XS", "S", "M", "L", "XL"],
    espalda: false,
    variantes: [
      { color: "Negro",   hex: "#1C1C1B", foto: "fotos/16.jpg", codigo: "POLDFSM21011MLNGM", buscar: "POLDFSM21011MLNG", disponibles: ["XS", "S", "M", "L", "XL"] },
      { color: "Grafito", hex: "#3F3F3E", foto: "fotos/17.jpg", codigo: "POLDFSM21011MJGOM", buscar: "POLDFSM21011MJGO", disponibles: ["XS", "S", "M", "L", "XL"] },
    ],
  },
  {
    id: "biker-mujer",
    nombre: "Biker Mujer",
    categoria: "Mujer",
    precio: 21990,
    tallas: ["XS", "S", "M", "L", "XL"],
    espalda: false,
    detalle: "Bolsillos laterales",
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/4.jpg", codigo: "CALDEP15-21101MNGS", buscar: "CALDEP15-21101MNG", disponibles: ["XS", "S", "M", "L", "XL"] },
    ],
  },
  {
    id: "jockey",
    nombre: "Jockey",
    categoria: "Accesorios",
    precio: 14490,
    tallas: ["Única"],
    espalda: false,
    ajuste: "contain",
    variantes: [
      { color: "Negro", hex: "#1C1C1B", foto: "fotos/1.jpg", codigo: "JOCDF3UNG", disponibles: ["Única"] },
    ],
  },
];
