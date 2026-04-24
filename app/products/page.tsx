"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Star, Eye, ShoppingCart, Heart } from "lucide-react"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Modern Leather Sofa",
    price: 1299,
    originalPrice: 1599,
    category: "Sofas",
    rating: 4.8,
    reviews: 124,
    image: "/placeholder.svg?height=300&width=400",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Scandinavian Dining Table",
    price: 899,
    category: "Tables",
    rating: 4.9,
    reviews: 89,
    image: "/placeholder.svg?height=300&width=400",
    badge: "New Arrival",
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    price: 549,
    originalPrice: 699,
    category: "Chairs",
    rating: 4.7,
    reviews: 203,
    image: "/placeholder.svg?height=300&width=400",
    badge: "Sale",
  },
  {
    id: 4,
    name: "Minimalist Bookshelf",
    price: 399,
    category: "Storage",
    rating: 4.6,
    reviews: 156,
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 5,
    name: "Luxury Velvet Armchair",
    price: 799,
    category: "Chairs",
    rating: 4.9,
    reviews: 78,
    image: "/placeholder.svg?height=300&width=400",
    badge: "Premium",
  },
  {
    id: 6,
    name: "Industrial Coffee Table",
    price: 459,
    category: "Tables",
    rating: 4.5,
    reviews: 92,
    image: "/placeholder.svg?height=300&width=400",
  },
]

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<number[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const addToCart = (productId: number) => {
    setCart((prev) => [...prev, productId])
    alert("Added to cart!")
  }

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Furniture Collection</h1>
              <p className="text-slate-600">Discover premium furniture with 3D preview</p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search furniture..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant={product.badge === "Sale" ? "destructive" : "default"}>{product.badge}</Badge>
                  </div>
                )}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => alert(`Viewing ${product.name}`)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => toggleWishlist(product.id)}
                      className={wishlist.includes(product.id) ? "text-red-500" : ""}
                    >
                      <Heart className={`h-4 w-4 ${wishlist.includes(product.id) ? "fill-current" : ""}`} />
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => addToCart(product.id)}>
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-slate-600">({product.reviews})</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{product.category}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-slate-500 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <Link href={`/products/${product.id}`}>
                    <Button>View in 3D</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 mx-auto mb-4 text-slate-400" />
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-slate-600">Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  )
}
