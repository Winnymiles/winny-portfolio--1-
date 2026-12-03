"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ModeToggle } from "./mode-toggle"
import { Menu, X, ArrowDown } from "lucide-react"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#recognition", label: "Recognition" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Winny Kameni — home">
          <span className="relative inline-flex h-2.5 w-2.5">
            <span className="absolute inset-0 rounded-full bg-spectrum" />
            <span className="absolute -inset-1 rounded-full bg-spectrum opacity-30 blur-sm" />
          </span>
          <span className="font-serif text-xl">Winny Kameni</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/winny-kameni-cv.pdf"
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground text-background text-sm px-4 h-9 hover:opacity-90 transition-opacity"
          >
            Resume <ArrowDown className="h-3.5 w-3.5" />
          </Link>
          <ModeToggle />
          <button
            type="button"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="py-3 font-serif text-2xl border-b border-border last:border-0"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/winny-kameni-cv.pdf"
              download
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground text-background text-sm h-11"
              onClick={() => setIsOpen(false)}
            >
              Download resume <ArrowDown className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
