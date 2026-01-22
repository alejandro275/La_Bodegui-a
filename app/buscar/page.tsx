"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import Link from "next/link"
import { Search, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { searchProducts } from "@/lib/products"
import { Toaster } from "@/components/ui/toaster"
import Loading from "./loading"

function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const results = searchProducts(query)

  return (
    <>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/catalogo">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Resultados de búsqueda</h1>
          <p className="text-muted-foreground">
            {results.length} resultados para "{query}"
          </p>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="bg-muted rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-4">No se encontraron resultados</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            No encontramos productos que coincidan con "{query}". 
            Intenta con otros términos o explora nuestro catálogo.
          </p>
          <Link href="/catalogo">
            <Button size="lg">
              Ver Catálogo Completo
            </Button>
          </Link>
        </div>
      )}
    </>
  )
}

export default function BuscarPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-secondary/30">
        <div className="container mx-auto px-4 py-8">
          <Suspense fallback={<Loading />}>
            <SearchResults />
          </Suspense>
        </div>
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}
