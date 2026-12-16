
export const PRODUCTS = [
  {
    
    id: 1,
    name: "Chaleco Premium Hombre",
    category: "Hombre",
    price: 200,
    image: "/imagenes/chaleco-negro.jpg",

    stock: {
      Negro: { CH: 3, M: 5, G: 7, EG: 2 },
      DarkNavy: { CH: 1, M: 1, G: 2, EG: 0 },
      DarkGray: { CH: 0, M: 1, G: 2, EG: 1 },
      Chocolate: { CH: 0, M: 2, G: 2, EG: 1 }
    },

    images: {
      Negro: "/imagenes/chaleco-negro.jpg",
      "Dark Navy": "/imagenes/chaleco-azul.jpg",
      "Dark Gray": "/imagenes/chaleco-gris.jpg",
      Chocolate: "/imagenes/chaleco-café.jpg"
    },

    description: "Chaleco premium para hombre, elegante y cómodo.",
    colors: ["Negro", "Dark Navy", "Dark Gray", "Chocolate"],
    sizes: ["CH", "M", "G", "EG"],
    active: true
  },

  {
    id: 2,
    name: "Chaleco Premium Mujer",
    category: "Mujer",
    price: 200,
    image: "/imagenes/chaleco-negro-mujer.jpeg",

    stock: {
      Negro: { CH: 2, M: 1, G: 2, EG: 2 },
      Rojo: { CH: 1, M: 1, G: 1, EG: 1 },
      Bronze: { CH: 1, M: 1, G: 1, EG: 1 },
      Beige: { CH: 1, M: 1, G: 1, EG: 1 },
      Grey: { CH: 1, M: 1},
      Purple: { CH: 1},
      Pink: { CH: 1},
      Coral: { M: 2}
    },

    images: {
      Negro: "/imagenes/chaleco-negro-mujer.jpeg",
      Beige: "/imagenes/chaleco-beige.jpeg",
      Rojo: "/imagenes/chaleco-rojo.jpeg",
      Bronze: "/imagenes/chaleco-bronze.jpeg",
      Grey: "/imagenes/chaleco-grey.jpeg",
      Purple: "/imagenes/chaleco-purple.jpeg",
      Pink: "/imagenes/chaleco-pink.jpeg",
      Coral: "/imagenes/chaleco-coral.jpeg"
    },

    description: "Chaleco casual para mujer con diseño moderno.",
    colors: ["Negro", "Beige", "Rojo", "Bronze", "Grey", "Purple", "Pink", "Coral"],
    sizes: ["CH", "M", "G", "EG"],
    active: true
  },
  {
  id: 100,
  name: "Pants Estilo Cargo",
  category: "Pants Estilo Cargo",
  description: "Pants cargo con diseño moderno y cómodo.",
  price: 130,
  image: "/imagenes/pants-cargo-negro.jpg",

  colors: ["Negro", "Gris", "Café"],
  sizes: ["Unitalla"],

  images: {
    Negro: "/imagenes/pants-cargo-negro.jpg",
    Gris: "/imagenes/pants-cargo-gris.jpg",
    Café: "/imagenes/pants-cargo-café.jpg"
  },

  stock: {
    // Negro: { Unitalla: 2 },
    Gris: { Unitalla: 1 }
    // Café: { Unitalla: 1 }
  },
  active: true
},
{
  id: 101,
  name: "Pijama Suave",
  category: "Pijamas",
  description: "Pijama cómoda y suave para descansar.",
  price: 120,
  image: "/imagenes/pijama-suave-rosa.jpg",

  colors: ["Rosa", "Blanco", "Amarillo"],
  sizes: ["Unitalla"],

  images: {
    Rosa: "/imagenes/pijama-suave-rosa.jpg",
    Blanco: "/imagenes/pijama-suave-blanco.jpg",
    Amarillo: "/imagenes/pijama-suave-amarillo.jpg"
  },

  stock: {
    Rosa: { Unitalla: 1 },
    Blanco: { Unitalla: 2 },
    Amarillo: { Unitalla: 1 }
  },
  active: true
},
];
