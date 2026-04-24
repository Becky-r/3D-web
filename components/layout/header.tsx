"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Search, Bell, User, ShoppingCart, Heart, Settings, LogOut, Camera, Mic, Filter, ScanLine } from "lucide-react"

export function Header() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isVoiceSearch, setIsVoiceSearch] = useState(false)

  const handleVoiceSearch = () => {
    setIsVoiceSearch(!isVoiceSearch)
    // Voice search implementation would go here
    alert("Voice search activated! (Feature coming soon)")
  }

  const handleVisualSearch = () => {
    alert("Visual search activated! Upload an image to find similar furniture.")
  }

  const handleARSearch = () => {
    alert("AR search activated! Point your camera at furniture to find similar items.")
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden md:block" />
          <BreadcrumbItem>
            <BreadcrumbPage>Home</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Advanced Search */}
      <div className="ml-auto flex items-center gap-2">
        <div className="relative flex items-center">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search with AI, voice, or image..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-20 w-80"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
            <Button size="sm" variant="ghost" onClick={handleVoiceSearch} className="h-6 w-6 p-0">
              <Mic className={`h-3 w-3 ${isVoiceSearch ? "text-red-500" : ""}`} />
            </Button>
            <Button size="sm" variant="ghost" onClick={handleVisualSearch} className="h-6 w-6 p-0">
              <Camera className="h-3 w-3" />
            </Button>
            <Button size="sm" variant="ghost" onClick={handleARSearch} className="h-6 w-6 p-0">
              <ScanLine className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Advanced Filters */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Advanced Filters</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Price Range</DropdownMenuItem>
            <DropdownMenuItem>Material Type</DropdownMenuItem>
            <DropdownMenuItem>Color Palette</DropdownMenuItem>
            <DropdownMenuItem>Room Type</DropdownMenuItem>
            <DropdownMenuItem>Style Category</DropdownMenuItem>
            <DropdownMenuItem>Brand</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>AI Style Match</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">3</Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <div className="flex flex-col gap-1">
                <p className="font-medium">New AR feature available!</p>
                <p className="text-sm text-muted-foreground">Try our new AR room preview</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <div className="flex flex-col gap-1">
                <p className="font-medium">Price drop alert</p>
                <p className="text-sm text-muted-foreground">Modern Sofa is now 20% off</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <div className="flex flex-col gap-1">
                <p className="font-medium">AI recommendation ready</p>
                <p className="text-sm text-muted-foreground">New items match your style</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Cart */}
        <Button variant="ghost" size="sm" className="relative">
          <ShoppingCart className="h-5 w-5" />
          <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">2</Badge>
        </Button>

        {/* Wishlist */}
        <Button variant="ghost" size="sm" className="relative">
          <Heart className="h-5 w-5" />
          <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">5</Badge>
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative h-8 w-8 rounded-full">
              <User className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Orders</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
