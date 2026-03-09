"use client"
import Link from "next/link"
import { motion } from "framer-motion"

interface ProductCardProps {
  title: string
  image: string
  link: string
  description?: string
}

function ProductCard({ title, image, link, description }: ProductCardProps) {
  return (
    <Link href={link} className="group block">
      <motion.div
        className="relative aspect-[3/4] overflow-hidden bg-white mb-4 border border-gray-200 shadow-sm"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 bg-white"
        />
      </motion.div>
      <h3 className="text-lg font-medium text-gray-900 mb-1 group-hover:text-amber-600 transition-colors">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-gray-600">{description}</p>
      )}
    </Link>
  )
}

export function ProductCategories() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Schmuck Section */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
              Schmuck
            </h2>
            <Link href="/schmuck" className="text-sm font-medium text-amber-600 hover:text-amber-700">
              Alle anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              title="Diamantringe"
              image="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
              link="/schmuck/ringe"
              description="Zeitlos und elegant"
            />
            <ProductCard
              title="Halsketten"
              image="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
              link="/schmuck/halsketten"
              description="Luxuriöse Designs"
            />
            <ProductCard
              title="Ohrringe"
              image="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
              link="/schmuck/ohrringe"
              description="Funkelnde Brillanz"
            />
            <ProductCard
              title="Armbänder"
              image="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
              link="/schmuck/armbaender"
              description="Raffinierte Eleganz"
            />
          </div>
        </div>

        {/* Uhren Section */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
              Uhren
            </h2>
            <Link href="/uhren" className="text-sm font-medium text-amber-600 hover:text-amber-700">
              Alle anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              title="Herrenuhren"
              image="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80"
              link="/uhren/herren"
              description="Präzision & Stil"
            />
            <ProductCard
              title="Damenuhren"
              image="https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80"
              link="/uhren/damen"
              description="Elegante Zeitmesser"
            />
            <ProductCard
              title="Luxusuhren"
              image="https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=800&q=80"
              link="/uhren/luxus"
              description="Exklusive Kollektionen"
            />
            <ProductCard
              title="Chronographen"
              image="https://images.unsplash.com/photo-1526045478516-99145907023c?w=800&q=80"
              link="/uhren/chronographen"
              description="Sportliche Präzision"
            />
          </div>
        </div>

        {/* Trauringe Section */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
              Trauringe
            </h2>
            <Link href="/trauringe" className="text-sm font-medium text-amber-600 hover:text-amber-700">
              Alle anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              title="Klassisch"
              image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
              link="/trauringe/klassisch"
              description="Traditionelle Schönheit"
            />
            <ProductCard
              title="Modern"
              image="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80"
              link="/trauringe/modern"
              description="Zeitgenössisches Design"
            />
            <ProductCard
              title="Mit Diamanten"
              image="https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800&q=80"
              link="/trauringe/diamanten"
              description="Funkelnde Details"
            />
            <ProductCard
              title="Individuell"
              image="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
              link="/trauringe/individuell"
              description="Maßgefertigt"
            />
          </div>
        </div>

        {/* Diamanten Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
              Diamanten
            </h2>
            <Link href="/diamanten" className="text-sm font-medium text-amber-600 hover:text-amber-700">
              Alle anzeigen →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              title="Solitäre"
              image="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80"
              link="/diamanten/solitaere"
              description="Einzelne Brillanz"
            />
            <ProductCard
              title="Diamantketten"
              image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
              link="/diamanten/ketten"
              description="Luxuriöser Glanz"
            />
            <ProductCard
              title="Ohrstecker"
              image="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80"
              link="/diamanten/ohrstecker"
              description="Klassische Eleganz"
            />
            <ProductCard
              title="Investment"
              image="https://images.unsplash.com/photo-1598560917505-59a1746a9e2e?w=800&q=80"
              link="/diamanten/investment"
              description="Wertanlage"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
