import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">
              La Bodeguiña <span className="text-accent">del Otakiño</span>
            </h2>
            <p className="text-background/70 mb-4 max-w-md">
              Tu tienda de confianza para coleccionables de anime y manga. 
              Las mejores figuras al mejor precio con envío a todo el país.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-background/70 hover:text-background transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="text-background/70 hover:text-background transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/carrito" className="text-background/70 hover:text-background transition-colors">
                  Mi Carrito
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Contacto</h3>
            <ul className="space-y-2 text-background/70">
              <li>contacto@bodeguina-otakino.com</li>
              <li>+34 123 456 789</li>
              <li>Lun - Vie: 9:00 - 18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} La Bodeguiña del Otakiño. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
