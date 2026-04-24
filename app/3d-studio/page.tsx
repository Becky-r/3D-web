"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CuboidIcon as Cube,
  Settings,
  Download,
  Share2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Move3D,
  Sun,
  Camera,
  Eye,
} from "lucide-react"

export default function Studio3DPage() {
  const [selectedModel, setSelectedModel] = useState("sofa")
  const [selectedColor, setSelectedColor] = useState("#8B4513")
  const [selectedMaterial, setSelectedMaterial] = useState("leather")
  const [lighting, setLighting] = useState([50])
  const [showWireframe, setShowWireframe] = useState(false)
  const [showShadows, setShowShadows] = useState(true)

  const models = [
    { id: "sofa", name: "Modern Sofa", category: "Seating" },
    { id: "chair", name: "Office Chair", category: "Seating" },
    { id: "table", name: "Dining Table", category: "Tables" },
    { id: "bed", name: "Platform Bed", category: "Bedroom" },
  ]

  const materials = [
    { id: "leather", name: "Premium Leather", preview: "#8B4513" },
    { id: "fabric", name: "Soft Fabric", preview: "#696969" },
    { id: "velvet", name: "Luxury Velvet", preview: "#4B0082" },
    { id: "wood", name: "Natural Wood", preview: "#DEB887" },
  ]

  const colors = [
    "#8B4513",
    "#000000",
    "#FFFFFF",
    "#696969",
    "#4B0082",
    "#8B0000",
    "#006400",
    "#FF4500",
    "#FFD700",
    "#FF69B4",
    "#00CED1",
    "#9370DB",
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Cube className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">3D Studio Pro</h1>
            <Badge className="ml-2">Advanced</Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            Professional 3D modeling and customization tools for furniture design
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* 3D Viewer */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    3D Viewport
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <ZoomOut className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Move3D className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-lg h-96 flex items-center justify-center border">
                  {/* Advanced 3D Viewer Placeholder */}
                  <div className="text-center">
                    <div
                      className="w-48 h-32 mx-auto mb-4 rounded-lg shadow-lg transition-all duration-300"
                      style={{
                        backgroundColor: selectedColor,
                        transform: "perspective(500px) rotateX(10deg) rotateY(15deg)",
                      }}
                    />
                    <Badge className="bg-green-500 text-white">Advanced 3D Rendering Active</Badge>
                  </div>

                  {/* Overlay Controls */}
                  <div className="absolute top-4 left-4 space-y-2">
                    <Badge variant="outline">Model: {selectedModel}</Badge>
                    <Badge variant="outline">Material: {selectedMaterial}</Badge>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary">
                        <Camera className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Controls
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="model" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="model">Model</TabsTrigger>
                    <TabsTrigger value="material">Material</TabsTrigger>
                    <TabsTrigger value="lighting">Lighting</TabsTrigger>
                  </TabsList>

                  <TabsContent value="model" className="space-y-4">
                    <div>
                      <Label>Select Model</Label>
                      <Select value={selectedModel} onValueChange={setSelectedModel}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {models.map((model) => (
                            <SelectItem key={model.id} value={model.id}>
                              {model.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch id="wireframe" checked={showWireframe} onCheckedChange={setShowWireframe} />
                      <Label htmlFor="wireframe">Wireframe Mode</Label>
                    </div>
                  </TabsContent>

                  <TabsContent value="material" className="space-y-4">
                    <div>
                      <Label>Material Type</Label>
                      <Select value={selectedMaterial} onValueChange={setSelectedMaterial}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {materials.map((material) => (
                            <SelectItem key={material.id} value={material.id}>
                              {material.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Color Palette</Label>
                      <div className="grid grid-cols-6 gap-2 mt-2">
                        {colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`w-8 h-8 rounded-full border-2 ${
                              selectedColor === color ? "border-primary" : "border-muted"
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="lighting" className="space-y-4">
                    <div>
                      <Label>Lighting Intensity</Label>
                      <Slider value={lighting} onValueChange={setLighting} max={100} step={1} className="mt-2" />
                      <div className="text-sm text-muted-foreground mt-1">{lighting[0]}%</div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch id="shadows" checked={showShadows} onCheckedChange={setShowShadows} />
                      <Label htmlFor="shadows">Enable Shadows</Label>
                    </div>

                    <Button className="w-full bg-transparent" variant="outline">
                      <Sun className="mr-2 h-4 w-4" />
                      Environment Lighting
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card>
              <CardHeader>
                <CardTitle>Export & Share</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Export 3D Model
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Camera className="mr-2 h-4 w-4" />
                  Capture Screenshot
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Configuration
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
