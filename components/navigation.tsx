"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Search, Sparkles, Home } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    {
      href: "/",
      label: "Home",
      icon: Home,
      active: pathname === "/",
    },
    {
      href: "/detector",
      label: "Detector",
      icon: Search,
      active: pathname === "/detector",
    },
    {
      href: "/generator",
      label: "Generator",
      icon: Sparkles,
      active: pathname === "/generator",
    },
  ]

  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">K</span>
            </div>
            <span className="font-bold text-xl text-primary">Kolam Kanya</span>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.href}
                  asChild
                  variant={item.active ? "default" : "ghost"}
                  size="sm"
                  className={cn("flex items-center gap-2", item.active && "bg-primary text-primary-foreground")}
                >
                  <Link href={item.href}>
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                </Button>
              )
            })}

            <Button asChild variant="ghost" size="sm" className="ml-2">
              <Link href="/about">About</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
