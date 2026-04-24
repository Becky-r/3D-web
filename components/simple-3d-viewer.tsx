"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense } from "react"

interface Simple3DViewerProps {
  modelUrl: string
  selectedColor?: string
  selectedMaterial?: string
}

function SimpleFurnitureModel({ selectedColor, selectedMaterial }: Simple3DViewerProps) {
  return (
    <group>
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 1, 3]} />
        <meshStandardMaterial
          color={selectedColor?.toLowerCase() || "brown"}
          roughness={selectedMaterial === "Leather" ? 0.3 : selectedMaterial === "Fabric" ? 0.8 : 0.1}
        />
      </mesh>
    </group>
  )
}

export function Simple3DViewer({ modelUrl, selectedColor, selectedMaterial }: Simple3DViewerProps) {
  return (
    <div className="w-full h-96 bg-slate-100 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }} shadows>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
        <Suspense fallback={null}>
          <SimpleFurnitureModel modelUrl={modelUrl} selectedColor={selectedColor} selectedMaterial={selectedMaterial} />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#f0f0f0" />
        </mesh>
      </Canvas>
    </div>
  )
}
