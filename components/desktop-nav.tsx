"use client"

import Link from "next/link"

export function DesktopNav() {
  return (
    <nav className="nav-bar-simple nav-visible hidden lg:block">
      <div className="nav-container-simple">
        <div className="w-full max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between">
            {/* Brand on the left */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Go to Home"
              className="text-white font-bold tracking-wide hover:text-blue-400 transition-colors"
            >
              FLANKERTECH SOLUTION
            </button>

            {/* Links on the right */}
            <div className="flex items-center gap-6">
              <a href="#services" className="text-white/90 hover:text-white transition-colors">
                Services
              </a>
              <Link href="/projects" className="text-white/90 hover:text-white transition-colors">
                Our Projects
              </Link>
              <Link href="/contact" className="text-white/90 hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default DesktopNav
