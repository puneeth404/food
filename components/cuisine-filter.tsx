"use client"

import { cn } from "@/lib/utils"
import { cuisineFilters } from "@/lib/data"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {cuisineFilters.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => onCuisineChange(cuisine)}
            className={cn(
              "whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200",
              selectedCuisine === cuisine
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-secondary text-secondary-foreground hover:bg-muted",
            )}
          >
            {cuisine}
          </button>
        ))}
      </div>
    </div>
  )
}
