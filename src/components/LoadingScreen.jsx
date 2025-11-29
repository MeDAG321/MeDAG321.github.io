import { motion } from 'framer-motion'
import { Search, BarChart3, CheckCircle2 } from 'lucide-react'

const LOADING_STEPS = [
  { icon: Search, text: '🔍 Ana karşılaştırma yapılıyor...', delay: 0, progress: 33 },
  { icon: BarChart3, text: '💰 Fiyat ve kullanıcı deneyimi analizi...', delay: 1, progress: 66 },
  { icon: CheckCircle2, text: '🔬 Teknik analiz ve satın alma rehberi hazırlanıyor...', delay: 2, progress: 100 },
]

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-3xl p-12 max-w-2xl mx-auto text-center"
    >
      <div className="mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 mx-auto mb-6"
        >
          <div className="w-full h-full rounded-full border-4 border-white/20 border-t-orange-500"></div>
        </motion.div>

        <h3 className="text-2xl font-bold text-white mb-2">
          Karşılaştırılıyor...
        </h3>
        <p className="text-white/70">
          AI asistanınız ürünleri detaylı analiz ediyor
        </p>
      </div>

      <div className="space-y-4">
        {LOADING_STEPS.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay }}
            className="flex items-center gap-3 bg-white/5 rounded-lg p-4"
          >
            <step.icon className="w-6 h-6 text-orange-400" />
            <span className="text-white">{step.text}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-8">
        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-orange-500 to-pink-500"
          />
        </div>
      </div>
    </motion.div>
  )
}
