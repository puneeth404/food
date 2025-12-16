"use client"

import { useState } from "react"
import { Search, MapPin, User, ShoppingBag, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cities } from "@/lib/data"

interface NavbarProps {
  selectedCity: string
  onCityChange: (city: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function Navbar({ selectedCity, onCityChange, searchQuery, onSearchChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <span className="text-xl font-bold text-primary-foreground">S</span>
            </div>
            <span className="hidden text-xl font-bold tracking-tight text-foreground sm:block">Smart Food Finder</span>
          </div>

          {/* City Selector & Search - Desktop */}
          <div className="hidden flex-1 items-center gap-3 md:flex md:max-w-xl">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 rounded-full border-border bg-secondary px-4 transition-all hover:border-primary hover:bg-secondary"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{selectedCity}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {cities.map((city) => (
                  <DropdownMenuItem
                    key={city}
                    onClick={() => onCityChange(city)}
                    className={selectedCity === city ? "bg-secondary" : ""}
                  >
                    {city}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for restaurants or dishes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="h-10 rounded-full border-border bg-secondary pl-10 pr-4 transition-all focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 rounded-full text-muted-foreground hover:text-foreground"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </Button>
            <Button size="sm" className="gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-transparent"
                  >
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{selectedCity}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="w-48">
                  {cities.map((city) => (
                    <DropdownMenuItem key={city} onClick={() => onCityChange(city)}>
                      {city}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search restaurants..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="rounded-full pl-10"
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 rounded-full bg-transparent">
                  <User className="mr-2 h-4 w-4" />
                  Sign In
                </Button>
                <Button className="flex-1 rounded-full bg-primary text-primary-foreground">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Cart
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
