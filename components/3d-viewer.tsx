"use client"

import type React from "react"

import { useState } from "react"

interface Viewer3DProps {
  modelUrl: string
  selectedColor?: string
  selectedMaterial?: string
}

export function Viewer3D({ modelUrl, selectedColor = "brown", selectedMaterial = "Leather" }: Viewer3DProps) {
  const [isRotating, setIsRotating] = useState(false)
  const [rotation, setRotation] = useState(0)

  const handleMouseDown = () => {
    setIsRotating(true)
  }

  const handleMouseUp = () => {
    setIsRotating(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isRotating) {
      setRotation((prev) => prev + e.movementX)
    }
  }

  return (
    <div className="w-full h-96 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden relative border">
      {/* 3D Viewer Placeholder */}
      <div
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
      >
        <div className="relative transition-transform duration-100" style={{ transform: `rotateY(${rotation}deg)` }}>
          {/* Furniture Model Representation */}
          <div className="relative">
            {/* Sofa Base */}
            <div
              className="w-48 h-24 rounded-lg shadow-lg border-2"
              style={{
                backgroundColor: selectedColor?.toLowerCase() || "brown",
                borderColor:
                  selectedMaterial === "Leather" ? "#8B4513" : selectedMaterial === "Fabric" ? "#696969" : "#4B0082",
              }}
            />
            {/* Sofa Back */}
            <div
              className="w-48 h-16 rounded-t-lg shadow-lg border-2 -mt-2"
              style={{
                backgroundColor: selectedColor?.toLowerCase() || "brown",
                borderColor:
                  selectedMaterial === "Leather" ? "#8B4513" : selectedMaterial === "Fabric" ? "#696969" : "#4B0082",
              }}
            />
            {/* Sofa Arms */}
            <div
              className="absolute top-0 left-0 w-8 h-20 rounded-lg shadow-lg border-2"
              style={{
                backgroundColor: selectedColor?.toLowerCase() || "brown",
                borderColor:
                  selectedMaterial === "Leather" ? "#8B4513" : selectedMaterial === "Fabric" ? "#696969" : "#4B0082",
              }}
            />
            <div
              className="absolute top-0 right-0 w-8 h-20 rounded-lg shadow-lg border-2"
              style={{
                backgroundColor: selectedColor?.toLowerCase() || "brown",
                borderColor:
                  selectedMaterial === "Leather" ? "#8B4513" : selectedMaterial === "Fabric" ? "#696969" : "#4B0082",
              }}
            />
          </div>
        </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
        <div className="text-xs text-slate-600">
          <div>Material: {selectedMaterial}</div>
          <div>Color: {selectedColor}</div>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
        <div className="text-xs text-slate-600">Drag to rotate</div>
      </div>
    </div>
  )
}
