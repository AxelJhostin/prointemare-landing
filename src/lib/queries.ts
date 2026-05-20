import { client, urlFor } from './sanity'

export type Producto = {
  nombre: string
  categoria: string
  descripcion: string
  imagen?: {
    asset: { _ref: string; _type: string }
    hotspot?: { x: number; y: number; height: number; width: number }
  }
  precio?: number
  tags?: string[]
  disponible: boolean
}

const PRODUCTOS_QUERY = `
  *[_type == "producto" && disponible == true] | order(_createdAt asc) {
    nombre,
    categoria,
    descripcion,
    imagen,
    precio,
    tags,
    disponible
  }
`

export async function getProductos(): Promise<Producto[]> {
  return client.fetch(PRODUCTOS_QUERY)
}

export function getImageUrl(
  imagen: Producto['imagen'],
  width = 600,
  height = 400,
): string | null {
  if (!imagen?.asset) return null
  return urlFor(imagen).width(width).height(height).fit('crop').auto('format').url()
}
