import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

const POPULAR = [
  { product1: 'iPhone 15 Pro Max', product2: 'Samsung Galaxy S24 Ultra', category: 'telefon' },
  { product1: 'PlayStation 5', product2: 'Xbox Series X', category: 'konsol' },
  { product1: 'MacBook Air M3', product2: 'MacBook Air M2', category: 'laptop' },
  { product1: 'AirPods Pro 2', product2: 'Samsung Galaxy Buds 2 Pro', category: 'kulaklik' },
]

export default function PopularComparisons({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-6 h-6 text-orange-400" />
        <h3 className="text-xl font-bold text-white">Popüler Karşılaştırmalar</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {POPULAR.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelect(item.product1, item.product2, item.category)}
            className="p-4 rounded-xl glass hover:bg-white/20 text-left transition-all group"
          >
            <div className="text-white/90 text-sm font-medium mb-1 group-hover:text-white">
              {item.product1}
            </div>
            <div className="text-white/50 text-xs">vs</div>
            <div className="text-white/90 text-sm font-medium group-hover:text-white">
              {item.product2}
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
