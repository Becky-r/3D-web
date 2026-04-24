"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Share2, Star, ShoppingCart, Truck, Shield, RotateCcw, Minus, Plus } from "lucide-react"
import Link from "next/link"
import { Viewer3D } from "@/components/3d-viewer"

// Mock product data
const product = {
  id: 1,
  name: "Modern Leather Sofa",
  price: 1299,
  originalPrice: 1599,
  category: "Sofas",
  rating: 4.8,
  reviews: 124,
  description:
    "Experience ultimate comfort with our premium leather sofa. Crafted with top-grain leather and solid hardwood frame, this piece combines luxury with durability.",
  features: [
    "Top-grain leather upholstery",
    "Solid hardwood frame",
    "High-density foam cushions",
    "Removable cushion covers",
    "Available in multiple colors",
  ],
  dimensions: {
    width: "84 inches",
    depth: "36 inches",
    height: "32 inches",
    weight: "120 lbs",
  },
  materials: ["Leather", "Fabric", "Velvet"],
  colors: ["Black", "Brown", "White", "Navy", "Gray"],
  inStock: true,
  stockCount: 15,
  modelUrl: "/assets/3d/sofa.glb",
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const [selectedColor, setSelectedColor] = useState("Black")
  const [selectedMaterial, setSelectedMaterial] = useState("Leather")
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [cartItems, setCartItems] = useState<number[]>([])

  const addToCart = () => {
    setCartItems((prev) => [...prev, product.id])
    alert(`Added ${quantity} x ${product.name} to cart!`)
  }

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    alert(isWishlisted ? "Removed from wishlist" : "Added to wishlist!")
  }

  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Product link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-slate-600 hover:text-slate-900">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="text-slate-600 hover:text-slate-900">
              Products
            </Link>
            <span>/</span>
            <span className="text-slate-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Viewer */}
          <div className="space-y-4">
            <div className="relative">
              <Viewer3D modelUrl={product.modelUrl} selectedColor={selectedColor} selectedMaterial={selectedMaterial} />
              <div className="absolute top-4 left-4">
                <Badge className="bg-green-500">Interactive 3D</Badge>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => alert("AR View coming soon!")}>
                  AR View
                </Button>
                <Button size="sm" variant="secondary" onClick={() => alert("Fullscreen mode")}>
                  Fullscreen
                </Button>
              </div>
            </div>
            <div className="text-center text-sm text-slate-600">
              Click and drag to rotate • Scroll to zoom • Right-click to pan
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium ml-1">{product.rating}</span>
                </div>
                <span className="text-slate-600">({product.reviews} reviews)</span>
                <Badge variant="outline">{product.category}</Badge>
              </div>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-slate-500 line-through">${product.originalPrice}</span>
                )}
                <Badge variant="destructive">Save ${product.originalPrice! - product.price}</Badge>
              </div>
            </div>

            {/* Customization Options */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Material</label>
                <Select value={selectedMaterial} onValueChange={setSelectedMaterial}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {product.materials.map((material) => (
                      <SelectItem key={material} value={material}>
                        {material}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Color</label>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-2 ${
                        selectedColor === color ? "border-blue-500" : "border-slate-300"
                      }`}
                      style={{ backgroundColor: color.toLowerCase() }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
              <span className="text-sm">
                {product.inStock ? `In Stock (${product.stockCount} available)` : "Out of Stock"}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button size="lg" className="w-full" disabled={!product.inStock} onClick={addToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${product.price * quantity}
              </Button>
              <div className="flex gap-3">
                <Button variant="outline" size="lg" className="flex-1 bg-transparent" onClick={toggleWishlist}>
                  <Heart className={`mr-2 h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </Button>
                <Button variant="outline" size="lg" onClick={shareProduct}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-sm text-slate-600">Delivery in 5-7 business days</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium">30-Day Returns</div>
                  <div className="text-sm text-slate-600">Free returns within 30 days</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="font-medium">2-Year Warranty</div>
                  <div className="text-sm text-slate-600">Comprehensive coverage included</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
              <TabsTrigger value="care">Care Instructions</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <p className="text-slate-700 mb-4">{product.description}</p>
                  <h4 className="font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Dimensions</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Width:</span>
                          <span>{product.dimensions.width}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Depth:</span>
                          <span>{product.dimensions.depth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Height:</span>
                          <span>{product.dimensions.height}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Weight:</span>
                          <span>{product.dimensions.weight}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Materials</h4>
                      <div className="space-y-2">
                        {product.materials.map((material, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {material}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center py-8">
                    <Star className="h-12 w-12 mx-auto mb-4 text-yellow-400" />
                    <h3 className="text-xl font-semibold mb-2">Customer Reviews</h3>
                    <p className="text-slate-600">Reviews component would be implemented here</p>
                    <Button className="mt-4" onClick={() => alert("Review system coming soon!")}>
                      Write a Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="care" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4">Care Instructions</h4>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-medium mb-2">Daily Care</h5>
                      <p className="text-slate-700">
                        Dust regularly with a soft, dry cloth. Avoid direct sunlight and heat sources.
                      </p>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">Cleaning</h5>
                      <p className="text-slate-700">
                        For leather: Use leather cleaner and conditioner every 6 months. For spills, blot immediately.
                      </p>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">Maintenance</h5>
                      <p className="text-slate-700">
                        Rotate cushions regularly for even wear. Professional cleaning recommended annually.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
