"use client"

import type * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  Package,
  ShoppingCart,
  Heart,
  User,
  Settings,
  Sofa,
  Armchair,
  Table,
  Bed,
  Lamp,
  Archive,
  CuboidIcon as Cube,
  Palette,
  Camera,
  Brain,
  Sparkles,
  Bell,

} from "lucide-react"
const navigation = [
  {
    title: "Dashboard",
    items: [
      { title: "Home", url: "/", icon: Home },
      { title: "My Profile", url: "/profile", icon: User },
      { title: "Notifications", url: "/notifications", icon: Bell, badge: "3" },
    ],
  },
  {
    title: "Shopping",
    items: [
      { title: "All Products", url: "/products", icon: Package },
      { title: "Cart", url: "/cart", icon: ShoppingCart, badge: "2" },
      { title: "Wishlist", url: "/wishlist", icon: Heart, badge: "5" },
      { title: "Orders", url: "/orders", icon: Archive },
    ],
  },
  {
    title: "Categories",
    items: [
      { title: "Sofas & Couches", url: "/products?category=sofas", icon: Sofa },
      { title: "Chairs", url: "/products?category=chairs", icon: Armchair },
      { title: "Tables", url: "/products?category=tables", icon: Table },
      { title: "Beds", url: "/products?category=beds", icon: Bed },
      { title: "Lighting", url: "/products?category=lighting", icon: Lamp },
    ],
  },
  {
    title: "Advanced Features",
    items: [
      { title: "3D Studio", url: "/3d-studio", icon: Cube },
      { title: "AR Preview", url: "/ar-preview", icon: Camera },
      { title: "Room Designer", url: "/room-designer", icon: Palette },
      { title: "AI Recommendations", url: "/ai-recommendations", icon: Brain },
      { title: "Style Generator", url: "/style-generator", icon: Sparkles },
    ],
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-lg">
            <Package className="h-6 w-6" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h1 className="font-bold text-lg">Furniture3D Pro</h1>
            <p className="text-xs text-muted-foreground">Advanced 3D Experience</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={pathname === item.url}>
                      <Link href={item.url} className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className="ml-auto h-5 w-5 flex items-center justify-center p-0 text-xs"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/settings">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
