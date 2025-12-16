"use client"

import { RestaurantCard } from "./restaurant-card"
import type { Restaurant } from "@/lib/data"

interface RestaurantGridProps {
  restaurants: Restaurant[]
  onSelectRestaurant: (restaurant: Restaurant) => void
}

export function RestaurantGrid({ restaurants, onSelectRestaurant }: RestaurantGridProps) {
  if (restaurants.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mb-4 text-6xl">🍽️</div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">No restaurants found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{restaurants.length} Restaurants Found</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} onSelect={onSelectRestaurant} />
        ))}
      </div>
    </div>
  )
}
