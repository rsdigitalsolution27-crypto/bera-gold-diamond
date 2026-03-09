"use client"

import Link from "next/link"
import { Menu, Search, ShoppingBag, User, X } from "lucide-react"
import { useState } from "react"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
              <span className="text-gray-900">Bera Gold</span>
              <span className="text-amber-600">&Diamond</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/schmuck" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Schmuck
            </Link>
            <Link href="/uhren" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Uhren
            </Link>
            <Link href="/trauringe" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Trauringe
            </Link>
            <Link href="/diamanten" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Diamanten
            </Link>
            <Link href="/kollektionen" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Kollektionen
            </Link>
            <Link href="/service" className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors">
              Service
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button 
              className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link href="/schmuck" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Schmuck
            </Link>
            <Link href="/uhren" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Uhren
            </Link>
            <Link href="/trauringe" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Trauringe
            </Link>
            <Link href="/diamanten" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Diamanten
            </Link>
            <Link href="/kollektionen" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Kollektionen
            </Link>
            <Link href="/service" className="block text-sm font-medium text-gray-700 hover:text-amber-600 py-2">
              Service
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
