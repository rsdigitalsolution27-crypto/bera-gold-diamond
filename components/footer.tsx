import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">
              Bera Gold<span className="text-amber-500">&Diamond</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Exquisiter Schmuck und Uhren seit über 30 Jahren
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/schmuck" className="hover:text-amber-500 transition-colors">Schmuck</Link></li>
              <li><Link href="/uhren" className="hover:text-amber-500 transition-colors">Uhren</Link></li>
              <li><Link href="/trauringe" className="hover:text-amber-500 transition-colors">Trauringe</Link></li>
              <li><Link href="/diamanten" className="hover:text-amber-500 transition-colors">Diamanten</Link></li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <h4 className="font-semibold mb-4">Service</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/beratung" className="hover:text-amber-500 transition-colors">Beratung</Link></li>
              <li><Link href="/reparatur" className="hover:text-amber-500 transition-colors">Reparatur</Link></li>
              <li><Link href="/anpassung" className="hover:text-amber-500 transition-colors">Anpassung</Link></li>
              <li><Link href="/bewertung" className="hover:text-amber-500 transition-colors">Bewertung</Link></li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-semibold mb-4">Kontakt</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Musterstraße 123</li>
              <li>10115 Berlin</li>
              <li className="pt-2">Tel: +49 30 12345678</li>
              <li>info@beragold.de</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 Bera Gold&Diamond. Alle Rechte vorbehalten.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/impressum" className="hover:text-amber-500 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-amber-500 transition-colors">Datenschutz</Link>
            <Link href="/agb" className="hover:text-amber-500 transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
