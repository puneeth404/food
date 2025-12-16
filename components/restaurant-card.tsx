"use client"

import { Star, Clock, MapPin, Flame } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
  onSelect: (restaurant: Restaurant) => void
}

export function RestaurantCard({ restaurant, onSelect }: RestaurantCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={() => onSelect(restaurant)}
    >
      <div className="relative overflow-hidden">
        <img
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {restaurant.isPromoted && (
            <Badge className="bg-primary text-primary-foreground">
              <Flame className="mr-1 h-3 w-3" />
              Promoted
            </Badge>
          )}
          {restaurant.discount && <Badge className="bg-accent text-accent-foreground">{restaurant.discount}</Badge>}
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-card/95 px-2 py-1 shadow-md backdrop-blur-sm">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="text-sm font-bold text-card-foreground">{restaurant.rating}</span>
          <span className="text-xs text-muted-foreground">({restaurant.reviews.toLocaleString()})</span>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-1 text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
          {restaurant.name}
        </h3>

        <p className="mb-3 text-sm text-muted-foreground">{restaurant.cuisine.join(", ")}</p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{restaurant.city}</span>
          </div>
          <span className="font-medium text-primary">{restaurant.priceRange}</span>
        </div>
      </CardContent>
    </Card>
  )
}
