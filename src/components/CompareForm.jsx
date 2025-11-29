import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeftRight, Sparkles } from 'lucide-react'

const CATEGORIES = [
  { value: 'telefon', label: '📱 Telefon', emoji: '📱' },
  { value: 'laptop', label: '💻 Laptop', emoji: '💻' },
  { value: 'kulaklik', label: '🎧 Kulaklık', emoji: '🎧' },
  { value: 'tv', label: '📺 TV', emoji: '📺' },
  { value: 'kamera', label: '📷 Kamera', emoji: '📷' },
  { value: 'konsol', label: '🎮 Oyun Konsolu', emoji: '🎮' },
  { value: 'tablet', label: '📱 Tablet', emoji: '📱' },
  { value: 'saat', label: '⌚ Akıllı Saat', emoji: '⌚' },
  { value: 'diger', label: '🔍 Diğer', emoji: '🔍' },
]

export default function CompareForm({ onCompare }) {
  const [product1, setProduct1] = useState('')
  const [product2, setProduct2] = useState('')
  const [category, setCategory] = useState('telefon')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!product1.trim() || !product2.trim()) {
      alert('❌ Lütfen her iki ürünü de girin!')
      return
    }

    onCompare(product1, product2, category)
  }

  const handleSwap = () => {
    const temp = product1
    setProduct1(product2)
    setProduct2(temp)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-8 max-w-3xl mx-auto relative overflow-hidden"
    >
      {/* Dekoratif Fotoğraflar */}
      <img
        src="/images/photo1.jpg"
        className="absolute -left-24 top-10 w-48 opacity-10 rotate-12 animate-pulse pointer-events-none"
        alt="decoration"
      />
      <img
        src="/images/photo2.jpg"
        className="absolute -right-24 bottom-10 w-48 opacity-10 -rotate-12 animate-pulse pointer-events-none"
        alt="decoration"
      />

      <div className="text-center mb-8 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-2">
          Hangi ürünleri karşılaştıralım?
        </h2>
        <p className="text-white/70">
          İki ürün girin, AI sizin için detaylı analiz yapsın
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        {/* Product 1 */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Ürün 1
          </label>
          <input
            type="text"
            value={product1}
            onChange={(e) => setProduct1(e.target.value)}
            placeholder="Örn: iPhone 15 Pro Max"
            className="w-full px-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            className="p-3 rounded-full glass hover:bg-white/20 transition-all group"
            title="Ürünleri ters çevir"
          >
            <ArrowLeftRight className="w-6 h-6 text-white group-hover:rotate-180 transition-transform duration-300" />
          </button>
        </div>

        {/* Product 2 */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Ürün 2
          </label>
          <input
            type="text"
            value={product2}
            onChange={(e) => setProduct2(e.target.value)}
            placeholder="Örn: Samsung Galaxy S24 Ultra"
            className="w-full px-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-white/90 font-medium mb-2">
            Kategori
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value} className="bg-gray-800">
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full gradient-btn text-white font-bold py-5 rounded-xl text-lg flex items-center justify-center gap-2"
        >
          <Sparkles className="w-6 h-6" />
          Karşılaştırmaya Başla
        </button>
      </form>
    </motion.div>
  )
}
