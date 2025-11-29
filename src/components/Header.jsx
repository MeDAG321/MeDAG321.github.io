import { Settings } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Header({ onSettingsClick }) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass border-b border-white/20"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl">🔍</span>
          <div>
            <h1 className="text-2xl font-bold text-white">
              ProductCompare AI
            </h1>
            <p className="text-sm text-white/70">
              Yapay zeka ile akıllı karşılaştırma
            </p>
          </div>
        </div>

        <button
          onClick={onSettingsClick}
          className="p-2 rounded-lg glass hover:bg-white/20 transition-all"
        >
          <Settings className="w-6 h-6 text-white" />
        </button>
      </div>
    </motion.header>
  )
}
