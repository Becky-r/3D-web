"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Eye,
  ShoppingCart,
  Star,
  Heart,
  CuboidIcon as Cube,
  Camera,
  Brain,
  Palette,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react"
import Image from "next/image"

const featuredProducts = [
  {
    id: 1,
    name: "AI-Designed Modern Sofa",
    price: 1299,
    originalPrice: 1599,
    category: "Sofas",
    rating: 4.9,
    reviews: 234,
    image: "/placeholder.svg?height=300&width=400",
    badge: "AI Recommended",
    features: ["AR Compatible", "3D Customizable", "Smart Materials"],
  },
  {
    id: 2,
    name: "Adaptive Dining Table",
    price: 899,
    category: "Tables",
    rating: 4.8,
    reviews: 156,
    image: "/placeholder.svg?height=300&width=400",
    badge: "Smart Design",
    features: ["Size Adaptive", "Material Swap", "Room Sync"],
  },
  {
    id: 3,
    name: "Ergonomic AI Chair",
    price: 649,
    originalPrice: 799,
    category: "Chairs",
    rating: 4.9,
    reviews: 312,
    image: "/placeholder.svg?height=300&width=400",
    badge: "Best Seller",
    features: ["Posture AI", "Comfort Zones", "Health Tracking"],
  },
]

const advancedFeatures = [
  {
    icon: Cube,
    title: "Advanced 3D Studio",
    description: "Professional-grade 3D modeling and customization tools",
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    icon: Camera,
    title: "AR Room Preview",
    description: "See furniture in your actual space with advanced AR technology",
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
  },
  {
    icon: Brain,
    title: "AI Style Assistant",
    description: "Personalized recommendations based on your preferences and space",
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/20",
  },
  {
    icon: Palette,
    title: "Virtual Room Designer",
    description: "Complete room makeovers with AI-powered design suggestions",
    color: "text-orange-600",
    bgColor: "bg-orange-100 dark:bg-orange-900/20",
  },
]

const stats = [
  { label: "3D Models", value: "10,000+", icon: Cube },
  { label: "AR Sessions", value: "50,000+", icon: Camera },
  { label: "AI Recommendations", value: "1M+", icon: Brain },
  { label: "Happy Customers", value: "25,000+", icon: Users },
]

export default function HomePage() {
  const [cart, setCart] = useState<number[]>([])
  const [wishlist, setWishlist] = useState<number[]>([])

  const addToCart = (productId: number) => {
    setCart((prev) => [...prev, productId])
    alert(`Product ${productId} added to cart!`)
  }

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
    alert(`Product ${productId} ${wishlist.includes(productId) ? "removed from" : "added to"} wishlist!`)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                <Sparkles className="h-3 w-3 mr-1" />
                New AI Features Available
              </Badge>
              <h1 className="text-6xl font-bold mb-6">
                The Future of
                <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Furniture Shopping
                </span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Experience revolutionary 3D visualization, AR preview, AI recommendations, and virtual room design all
                in one platform.
              </p>
              <div className="flex gap-4">
                <Link href="/3d-studio">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    <Cube className="mr-2 h-5 w-5" />
                    Launch 3D Studio
                  </Button>
                </Link>
                <Link href="/ar-preview">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    Try AR Preview
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="3D Furniture Preview"
                  width={500}
                  height={400}
                  className="rounded-lg"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">Live 3D + AR</Badge>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-purple-500 text-white">AI Powered</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <stat.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">
              <Zap className="h-3 w-3 mr-1" />
              Advanced Features
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Revolutionary Technology</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the next generation of furniture shopping with our cutting-edge features
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advancedFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div
                    className={`${feature.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <Badge className="mb-4">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trending Now
              </Badge>
              <h2 className="text-4xl font-bold mb-4">AI-Curated Collection</h2>
              <p className="text-xl text-muted-foreground">
                Handpicked by our AI based on current trends and user preferences
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" size="lg">
                View All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant={product.badge === "Sale" ? "destructive" : "default"}>{product.badge}</Badge>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => alert(`Viewing ${product.name} in 3D`)}>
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
                    <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{product.category}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Link href={`/products/${product.id}`}>
                      <Button>
                        <Cube className="mr-2 h-4 w-4" />
                        View in 3D
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendation Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
            <CardContent className="p-12 text-center">
              <Brain className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">AI Style Assistant Ready</h2>
              <p className="text-xl mb-8 text-purple-100">
                Get personalized furniture recommendations based on your style, space, and preferences
              </p>
              <div className="flex gap-4 justify-center">
                <Link href="/ai-recommendations">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
                    <Brain className="mr-2 h-5 w-5" />
                    Start AI Analysis
                  </Button>
                </Link>
                <Link href="/style-generator">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10 bg-transparent"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Style
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
