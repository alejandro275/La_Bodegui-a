"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-card px-4 py-2 rounded-full mb-6 border border-border">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Nuevas figuras cada semana</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Tu tienda de{" "}
            <span className="text-primary">figuras de anime</span>{" "}
            favorita
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Encuentra las mejores figuras de tus animes favoritos. Dragon Ball, One Piece, 
            Demon Slayer y muchos más te esperan en La Bodeguiña del Otakiño.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalogo">
              <Button size="lg" className="w-full sm:w-auto">
                Ver Catálogo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/buscar?q=premium">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Figuras Premium
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
