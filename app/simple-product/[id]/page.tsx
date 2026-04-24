"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Star, ShoppingCart, Truck, Shield } from "lucide-react"
import { Simple3DViewer } from "@/components/simple-3d-viewer"

const product = {
  id: 1,
  name: "Modern Leather Sofa",
  price: 1299,
  originalPrice: 1599,
  category: "Sofas",
  rating: 4.8,
  reviews: 124,
  description: "Experience ultimate comfort with our premium leather sofa.",
  materials: ["Leather", "Fabric", "Velvet"],
  colors: ["Black", "Brown", "White", "Navy", "Gray"],
  inStock: true,
  modelUrl: "/assets/3d/sofa.glb",
}

export default function SimpleProductPage() {
  const [selectedColor, setSelectedColor] = useState("Black")
  const [selectedMaterial, setSelectedMaterial] = useState("Leather")
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Viewer */}
          <div className="space-y-4">
            <div className="relative">
              <Simple3DViewer
                modelUrl={product.modelUrl}
                selectedColor={selectedColor}
                selectedMaterial={selectedMaterial}
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-green-500">Interactive 3D</Badge>
              </div>
            </div>
            <div className="text-center text-sm text-slate-600">Click and drag to rotate • Scroll to zoom</div>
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

            {/* Simple Customization */}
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
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button size="lg" className="w-full">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${product.price}
              </Button>
              <div className="flex gap-3">
                <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                  <Heart className="mr-2 h-4 w-4" />
                  Add to Wishlist
                </Button>
              </div>
            </div>

            {/* Simple Shipping Info */}
            <div className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Free Shipping</div>
                  <div className="text-sm text-slate-600">Delivery in 5-7 business days</div>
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

        {/* Simple Product Description */}
        <div className="mt-16">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Product Description</h3>
              <p className="text-slate-700">{product.description}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
