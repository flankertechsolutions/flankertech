"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function NavBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 right-0 z-50 p-4 sm:p-8">
      <div className="flex gap-4 sm:gap-8">
        <Link
          href="/"
          className={cn(
            "text-sm sm:text-lg font-bold transition-colors hover:text-foreground",
            pathname === "/" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Home
        </Link>
        <Link
          href="/projects"
          className={cn(
            "text-sm sm:text-lg font-bold transition-colors hover:text-foreground",
            pathname === "/projects" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Projects
        </Link>
        <Link
          href="/contact"
          className={cn(
            "text-sm sm:text-lg font-bold transition-colors hover:text-foreground",
            pathname === "/contact" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Contact
        </Link>
      </div>
    </nav>
  )
}
