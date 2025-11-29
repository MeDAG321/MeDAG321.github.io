import { motion } from 'framer-motion'
import { ShoppingCart, ExternalLink } from 'lucide-react'

export default function AffiliateLinks({ product1, product2 }) {
  const stores = [
    {
      name: 'Hepsiburada',
      logo: '🛒',
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Trendyol',
      logo: '🛍️',
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Amazon.com.tr',
      logo: '📦',
      color: 'from-blue-500 to-blue-600'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-8"
    >
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <ShoppingCart className="w-7 h-7" />
          Satın Almak İster misin?
        </h3>
        <p className="text-white/70">
          En iyi fiyatları bulun ve satın alın
        </p>
      </div>

      <div className="grid gap-4">
        {stores.map((store, index) => (
          <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{store.logo}</span>
              <h4 className="font-semibold text-white text-lg">{store.name}</h4>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(product1 + ' ' + store.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between p-3 rounded-lg bg-gradient-to-r ${store.color} hover:shadow-lg transition-all group`}
              >
                <span className="text-white font-medium">{product1}</span>
                <ExternalLink className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(product2 + ' ' + store.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between p-3 rounded-lg bg-gradient-to-r ${store.color} hover:shadow-lg transition-all group`}
              >
                <span className="text-white font-medium">{product2}</span>
                <ExternalLink className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-white/50 text-sm mt-4">
        ⚠️ Fiyatlar değişebilir. Güncel fiyat için linklere tıklayın.
      </p>
    </motion.div>
  )
}
