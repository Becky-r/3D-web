import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
                <Package className="h-6 w-6" />
              </div>
              <span className="font-bold text-xl">Furniture3D Pro</span>
            </div>
            <p className="text-muted-foreground">
              Revolutionary 3D furniture experience with AR, AI, and advanced visualization technology.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Features</h3>
            <div className="space-y-2">
              <Link href="/3d-studio" className="block text-muted-foreground hover:text-foreground">
                3D Studio
              </Link>
              <Link href="/ar-preview" className="block text-muted-foreground hover:text-foreground">
                AR Preview
              </Link>
              <Link href="/room-designer" className="block text-muted-foreground hover:text-foreground">
                Room Designer
              </Link>
              <Link href="/ai-recommendations" className="block text-muted-foreground hover:text-foreground">
                AI Recommendations
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Support</h3>
            <div className="space-y-2">
              <Link href="/help" className="block text-muted-foreground hover:text-foreground">
                Help Center
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-foreground">
                Contact Us
              </Link>
              <Link href="/shipping" className="block text-muted-foreground hover:text-foreground">
                Shipping Info
              </Link>
              <Link href="/returns" className="block text-muted-foreground hover:text-foreground">
                Returns
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Stay Updated</h3>
            <p className="text-muted-foreground text-sm">Get the latest updates on new features and products.</p>
            <div className="flex space-x-2">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2024 Furniture3D Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
