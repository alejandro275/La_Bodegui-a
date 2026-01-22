"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Sword, Crown, Flame, Anchor, Ghost, Zap } from "lucide-react"

const animeCategories = [
  {
    name: "Dragon Ball",
    icon: Zap,
    href: "/buscar?q=dragon+ball",
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    name: "One Piece",
    icon: Anchor,
    href: "/buscar?q=one+piece",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    name: "Naruto",
    icon: Flame,
    href: "/buscar?q=naruto",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    name: "Attack on Titan",
    icon: Sword,
    href: "/buscar?q=attack+on+titan",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    name: "Demon Slayer",
    icon: Ghost,
    href: "/buscar?q=demon+slayer",
    color: "bg-red-500/10 text-red-600",
  },
  {
    name: "Jujutsu Kaisen",
    icon: Crown,
    href: "/buscar?q=jujutsu+kaisen",
    color: "bg-indigo-500/10 text-indigo-600",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3">Explora por Anime</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Encuentra figuras de tus series favoritas
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {animeCategories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Card className="h-full transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className={`p-3 rounded-full mb-3 ${category.color}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <span className="font-medium text-sm">{category.name}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
