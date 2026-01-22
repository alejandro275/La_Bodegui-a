import type { Product } from "@/contexts/cart-context"

export const products: Product[] = [
  {
    id: "1",
    name: "Goku Ultra Instinto",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=400&h=400&fit=crop",
    category: "Figuras de Acción",
    description: "Figura de alta calidad de Goku en su forma Ultra Instinto. Incluye efectos de aura y base especial.",
    anime: "Dragon Ball Super",
  },
  {
    id: "2",
    name: "Naruto Modo Sabio",
    price: 75.99,
    image: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=400&h=400&fit=crop",
    category: "Figuras de Acción",
    description: "Naruto Uzumaki en su icónico Modo Sabio. Detalles pintados a mano.",
    anime: "Naruto Shippuden",
  },
  {
    id: "3",
    name: "Levi Ackerman",
    price: 95.99,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "El soldado más fuerte de la humanidad en pose de combate. Edición limitada.",
    anime: "Attack on Titan",
  },
  {
    id: "4",
    name: "Luffy Gear 5",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "La transformación más épica de Luffy. Figura articulada con accesorios.",
    anime: "One Piece",
  },
  {
    id: "5",
    name: "Tanjiro Kamado",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=400&fit=crop",
    category: "Figuras de Acción",
    description: "Tanjiro con su espada Nichirin y efecto de agua. Base temática incluida.",
    anime: "Demon Slayer",
  },
  {
    id: "6",
    name: "Nezuko Kamado",
    price: 68.99,
    image: "https://images.unsplash.com/photo-1612036782180-6f0822045d55?w=400&h=400&fit=crop",
    category: "Figuras de Acción",
    description: "La adorable Nezuko en su forma demon. Incluye caja de madera decorativa.",
    anime: "Demon Slayer",
  },
  {
    id: "7",
    name: "Mikasa Ackerman",
    price: 85.99,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "Mikasa con equipo de maniobras tridimensional completo. Alta fidelidad.",
    anime: "Attack on Titan",
  },
  {
    id: "8",
    name: "Zoro Santoryu",
    price: 110.00,
    image: "https://images.unsplash.com/photo-1606663889134-b1dedb5ed8b7?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "Roronoa Zoro en pose de combate con sus tres espadas legendarias.",
    anime: "One Piece",
  },
  {
    id: "9",
    name: "Vegeta SSJB",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&h=400&fit=crop",
    category: "Figuras de Acción",
    description: "Vegeta Super Saiyan Blue con efectos de ki. Articulaciones móviles.",
    anime: "Dragon Ball Super",
  },
  {
    id: "10",
    name: "Itachi Uchiha",
    price: 92.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "Itachi con Sharingan activo y cuervo. Edición coleccionista.",
    anime: "Naruto Shippuden",
  },
  {
    id: "11",
    name: "Gojo Satoru",
    price: 125.00,
    image: "https://images.unsplash.com/photo-1611457194403-d3f8c35c4dcc?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "El hechicero más fuerte con su icónica venda. Dominio Ilimitado incluido.",
    anime: "Jujutsu Kaisen",
  },
  {
    id: "12",
    name: "Sukuna",
    price: 115.00,
    image: "https://images.unsplash.com/photo-1609743522653-52354461eb27?w=400&h=400&fit=crop",
    category: "Figuras Premium",
    description: "El Rey de las Maldiciones en toda su gloria. Detalles excepcionales.",
    anime: "Jujutsu Kaisen",
  },
]

export const categories = [
  "Todas",
  "Figuras de Acción",
  "Figuras Premium",
]

export const animes = [
  "Todos",
  "Dragon Ball Super",
  "Naruto Shippuden",
  "Attack on Titan",
  "One Piece",
  "Demon Slayer",
  "Jujutsu Kaisen",
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.anime.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery)
  )
}

export function filterProducts(category: string, anime: string): Product[] {
  return products.filter((product) => {
    const categoryMatch = category === "Todas" || product.category === category
    const animeMatch = anime === "Todos" || product.anime === anime
    return categoryMatch && animeMatch
  })
}
