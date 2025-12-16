"use client"

import { X, Star, Clock, MapPin, Plus, Minus, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import type { Restaurant, MenuItem } from "@/lib/data"

interface MenuModalProps {
  restaurant: Restaurant
  onClose: () => void
}

export function MenuModal({ restaurant, onClose }: MenuModalProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  const updateQuantity = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[itemId] || 0
      const newValue = Math.max(0, current + delta)
      return { ...prev, [itemId]: newValue }
    })
  }

  const totalItems = Object.values(quantities).reduce((a, b) => a + b, 0)
  const totalPrice = restaurant.menu.reduce((total, item) => {
    return total + item.price * (quantities[item.id] || 0)
  }, 0)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-2xl">
        {/* Header Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={restaurant.image || "/placeholder.svg"}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />

          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-card/90 p-2 text-card-foreground transition-colors hover:bg-card"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="mb-2 text-2xl font-bold text-primary-foreground">{restaurant.name}</h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-primary-foreground/90">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="font-medium">{restaurant.rating}</span>
                <span>({restaurant.reviews.toLocaleString()} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{restaurant.city}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="max-h-[50vh] overflow-y-auto p-6">
          <h3 className="mb-4 text-lg font-semibold text-card-foreground">Menu</h3>

          <div className="space-y-4">
            {restaurant.menu.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                quantity={quantities[item.id] || 0}
                onUpdateQuantity={(delta) => updateQuantity(item.id, delta)}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        {totalItems > 0 && (
          <div className="border-t border-border bg-secondary p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-muted-foreground">
                  {totalItems} item{totalItems > 1 ? "s" : ""} added
                </span>
                <div className="text-lg font-bold text-card-foreground">₹{totalPrice.toLocaleString()}</div>
              </div>
              <Button className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90">
                Proceed to Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function MenuItemCard({
  item,
  quantity,
  onUpdateQuantity,
}: {
  item: MenuItem
  quantity: number
  onUpdateQuantity: (delta: number) => void
}) {
  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md">
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="h-full w-full object-cover" />
        {item.isVeg && (
          <div className="absolute left-1 top-1 rounded-full bg-card p-0.5">
            <Leaf className="h-3 w-3 text-green-600" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-card-foreground">{item.name}</h4>
            {item.isBestseller && (
              <Badge variant="secondary" className="text-xs">
                Bestseller
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold text-primary">₹{item.price}</span>

          {quantity === 0 ? (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onUpdateQuantity(1)}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add
            </Button>
          ) : (
            <div className="flex items-center gap-2 rounded-full border border-border bg-secondary p-1">
              <button
                onClick={() => onUpdateQuantity(-1)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center font-medium text-foreground">{quantity}</span>
              <button
                onClick={() => onUpdateQuantity(1)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
