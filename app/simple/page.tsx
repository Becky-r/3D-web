import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Eye, ShoppingCart, Star } from "lucide-react"
import Image from "next/image"

const featuredProducts = [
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
]

export default function SimplePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Experience Furniture in <span className="text-blue-400">3D</span>
            </h1>
            <p className="text-xl mb-8 text-slate-300 max-w-2xl mx-auto">
              Visualize, customize, and shop premium furniture with our revolutionary 3D viewing technology.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Explore Collection <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-slate-600">Handpicked favorites with 3D preview</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-shadow">
                <div className="relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant={product.badge === "Sale" ? "destructive" : "default"}>{product.badge}</Badge>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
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
                    <span className="text-sm text-slate-600">({product.reviews} reviews)</span>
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
        </div>
      </section>
    </div>
  )
}
