export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  precio: number;
  imagen: string;
  fondo: string; // color pastel de la zona de imagen
}

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    precio: 45,
    imagen: "/img/sombrero.svg",
    fondo: "#f6e6c4",
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    fondo: "#e8f0ee",
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    precio: 35,
    imagen: "/img/aretes.svg",
    fondo: "#f1edf5",
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    precio: 60,
    imagen: "/img/macana.svg",
    fondo: "#fbeae4",
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    precio: 8.75,
    imagen: "/img/taza.svg",
    fondo: "#f6e6c4",
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    precio: 22,
    imagen: "/img/bolso.svg",
    fondo: "#eef2e3",
  },
  {
    id: 7,
    nombre: "Chocolate artesanal 70 %",
    categoria: "Gastronomía",
    descripcion: "Cacao fino de aroma del Austro, tostado y molido en pequeños lotes.",
    precio: 6.5,
    imagen: "/img/chocolate.svg",
    fondo: "#efe4dc",
  },
  {
    id: 8,
    nombre: "Collar de filigrana",
    categoria: "Joyería",
    descripcion: "Dije de plata 950 con diseño floral, tejido a mano en Chordeleg.",
    precio: 48,
    imagen: "/img/collar.svg",
    fondo: "#f1edf5",
  },
  {
    id: 9,
    nombre: "Poncho de lana",
    categoria: "Textiles",
    descripcion: "Lana de borrego hilada y teñida de forma natural. Abrigado y duradero.",
    precio: 75,
    imagen: "/img/poncho.svg",
    fondo: "#e8f0ee",
  },
];
