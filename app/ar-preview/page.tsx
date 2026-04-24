"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Camera,
  Smartphone,
  Monitor,
  Scan,
  Settings,
  Download,
  Share2,
  RotateCcw,
  Move,
  ZoomIn,
  Info,
} from "lucide-react"

export default function ARPreviewPage() {
  const [isARActive, setIsARActive] = useState(false)
  const [selectedDevice, setSelectedDevice] = useState("mobile")

  const startARSession = () => {
    setIsARActive(true)
    alert("AR session started! (This would activate your device camera)")
  }

  const stopARSession = () => {
    setIsARActive(false)
    alert("AR session ended")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Camera className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold">AR Preview Studio</h1>
            <Badge className="ml-2 bg-green-500">Live</Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            See furniture in your actual space with advanced augmented reality
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* AR Viewer */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    AR Camera View
                  </CardTitle>
                  <div className="flex gap-2">
                    {!isARActive ? (
                      <Button onClick={startARSession} className="bg-green-600 hover:bg-green-700">
                        <Scan className="mr-2 h-4 w-4" />
                        Start AR
                      </Button>
                    ) : (
                      <Button onClick={stopARSession} variant="destructive">
                        Stop AR
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 rounded-lg h-96 flex items-center justify-center border-2 border-dashed">
                  {!isARActive ? (
                    <div className="text-center">
                      <Camera className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-xl font-semibold mb-2">AR Camera Ready</h3>
                      <p className="text-muted-foreground mb-4">
                        Click "Start AR" to begin placing furniture in your space
                      </p>
                      <Button onClick={startARSession} size="lg">
                        <Scan className="mr-2 h-5 w-5" />
                        Activate AR Camera
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="relative">
                        {/* Simulated AR View */}
                        <div className="w-64 h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 rounded-lg mb-4 flex items-center justify-center">
                          <div className="text-center">
                            <div className="w-24 h-16 bg-amber-600 rounded-lg mx-auto mb-2 shadow-lg" />
                            <Badge className="bg-green-500 text-white">AR Object Placed</Badge>
                          </div>
                        </div>

                        {/* AR Controls Overlay */}
                        <div className="absolute top-2 right-2 flex gap-1">
                          <Button size="sm" variant="secondary">
                            <Move className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="secondary">
                            <RotateCcw className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="secondary">
                            <ZoomIn className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <Badge className="bg-red-500 text-white animate-pulse">🔴 AR Session Active</Badge>
                    </div>
                  )}
                </div>

                {isARActive && (
                  <div className="mt-4 flex justify-center gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Capture
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  AR Instructions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">1</Badge>
                    <div>
                      <p className="font-medium">Point your camera at a flat surface</p>
                      <p className="text-sm text-muted-foreground">
                        The floor or a table work best for furniture placement
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">2</Badge>
                    <div>
                      <p className="font-medium">Tap to place furniture</p>
                      <p className="text-sm text-muted-foreground">Touch the screen where you want to place the item</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">3</Badge>
                    <div>
                      <p className="font-medium">Adjust size and rotation</p>
                      <p className="text-sm text-muted-foreground">Use pinch gestures and rotation controls</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Device Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Device Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant={selectedDevice === "mobile" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setSelectedDevice("mobile")}
                >
                  <Smartphone className="mr-2 h-4 w-4" />
                  Mobile AR
                </Button>
                <Button
                  variant={selectedDevice === "desktop" ? "default" : "outline"}
                  className="w-full justify-start"
                  onClick={() => setSelectedDevice("desktop")}
                >
                  <Monitor className="mr-2 h-4 w-4" />
                  Desktop AR
                </Button>
              </CardContent>
            </Card>

            {/* AR Settings */}
            <Card>
              <CardHeader>
                <CardTitle>AR Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Settings className="mr-2 h-4 w-4" />
                  Calibrate Camera
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ZoomIn className="mr-2 h-4 w-4" />
                  Adjust Scale
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset Position
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Save AR Session
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share with Friends
                </Button>
              </CardContent>
            </Card>

            {/* System Requirements */}
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                AR features require a modern device with camera access and WebXR support.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </div>
  )
}
