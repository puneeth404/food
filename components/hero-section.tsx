"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 sm:py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/5" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-accent/5" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              <span>Discover 1000+ Restaurants</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Find Your Perfect <span className="text-primary">Food Experience</span>
            </h1>

            <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
              Explore the best restaurants, discover new cuisines, and order your favorite dishes delivered right to
              your doorstep.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                size="lg"
                className="group gap-2 rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90"
              >
                Explore Restaurants
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-border px-8 bg-transparent">
                View Offers
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 flex justify-center gap-8 lg:justify-start">
              <div>
                <div className="text-2xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Restaurants</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">500K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">50+</div>
                <div className="text-sm text-muted-foreground">Cities</div>
              </div>
            </div>
          </div>

          {/* Food Images Grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="animate-float overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src="/placeholder.svg?height=200&width=250"
                    alt="Biryani"
                    className="h-48 w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <div className="animate-float overflow-hidden rounded-2xl shadow-lg" style={{ animationDelay: "0.5s" }}>
                  <img
                    src="/placeholder.svg?height=180&width=250"
                    alt="Pizza"
                    className="h-44 w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="animate-float overflow-hidden rounded-2xl shadow-lg" style={{ animationDelay: "0.3s" }}>
                  <img
                    src="/placeholder.svg?height=180&width=250"
                    alt="Butter Chicken"
                    className="h-44 w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
                <div className="animate-float overflow-hidden rounded-2xl shadow-lg" style={{ animationDelay: "0.7s" }}>
                  <img
                    src="/placeholder.svg?height=200&width=250"
                    alt="Dessert"
                    className="h-48 w-full object-cover transition-transform hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
