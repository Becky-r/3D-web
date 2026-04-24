"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react"
import Image from "next/image"

const wishlistItems = [
  {
    id: 1,
    name: "Modern Leather Sofa",
    price: 1299,
    originalPrice: 1599,
    category: "Sofas",
    image: "/placeholder.svg?height=200&width=200",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Luxury Velvet Armchair",
    price: 799,
    category: "Chairs",
    image: "/placeholder.svg?height=200&width=200",
    badge: "Premium",
  },
]

export default function WishlistPage() {
  const [items, setItems] = useState(wishlistItems)

  const removeFromWishlist = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    alert("Removed from wishlist!")
  }

  const addToCart = (id: number) => {
    alert("Added to cart!")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <Heart className="h-16 w-16 mx-auto mb-6 text-slate-400" />
            <h1 className="text-2xl font-bold mb-4">Your wishlist is empty</h1>
            <p className="text-slate-600 mb-8">Save items you love to your wishlist.</p>
            <Link href="/products">
              <Button size="lg">
                Browse Products <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
          <p className="text-slate-600">{items.length} items saved</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="group hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {item.badge && (
                  <div className="absolute top-4 left-4">
                    <Badge variant={item.badge === "Sale" ? "destructive" : "default"}>{item.badge}</Badge>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => removeFromWishlist(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{item.category}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">${item.price}</span>
                    {item.originalPrice && <span className="text-slate-500 line-through">${item.originalPrice}</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={() => addToCart(item.id)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Link href={`/products/${item.id}`}>
                    <Button variant="outline">View</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
