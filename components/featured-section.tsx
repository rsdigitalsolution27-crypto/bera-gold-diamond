"use client"
import { motion } from "framer-motion"

export function FeaturedSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=80"
              alt="Exklusive Kollektion"
              className="w-full h-[600px] object-cover"
            />
          </motion.div>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
              Exklusive Kollektion 2026
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Entdecken Sie unsere neueste Kollektion, die Tradition und Innovation vereint. 
              Jedes Stück wird von Meisterhandwerkern mit größter Sorgfalt gefertigt und 
              verkörpert zeitlose Eleganz.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-amber-600 mr-3">✦</span>
                <span className="text-gray-700">Handverlesene Diamanten höchster Qualität</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-600 mr-3">✦</span>
                <span className="text-gray-700">Zertifizierte Echtheit und Herkunft</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-600 mr-3">✦</span>
                <span className="text-gray-700">Lebenslange Garantie und Service</span>
              </li>
            </ul>
            <button className="px-8 py-4 bg-gray-900 hover:bg-amber-600 text-white font-medium rounded-sm transition-colors duration-300">
              Mehr erfahren
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
