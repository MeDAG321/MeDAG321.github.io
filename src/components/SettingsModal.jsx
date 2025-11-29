import { motion, AnimatePresence } from 'framer-motion'
import { X, Key, Trash2, BarChart } from 'lucide-react'

export default function SettingsModal({ isOpen, onClose, apiKey, onClearKey }) {
  const stats = JSON.parse(localStorage.getItem('usage_stats') || '{"total": 0, "thisMonth": 0, "today": 0}')

  const maskedKey = apiKey ? `${apiKey.slice(0, 7)}...${apiKey.slice(-4)}` : 'Yok'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-2xl p-8 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  ⚙️ Ayarlar
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg glass hover:bg-white/20"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="space-y-6">
                {/* API Key */}
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Key className="w-5 h-5 text-orange-400" />
                    <h3 className="font-semibold text-white">API Key</h3>
                  </div>
                  <p className="text-white/70 text-sm font-mono mb-3">
                    {maskedKey}
                  </p>
                  <p className="text-green-400 text-sm flex items-center gap-1">
                    ✅ Geçerli
                  </p>
                </div>

                {/* Usage Stats */}
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <BarChart className="w-5 h-5 text-blue-400" />
                    <h3 className="font-semibold text-white">Kullanım İstatistikleri</h3>
                  </div>
                  <div className="space-y-2 text-sm text-white/70">
                    <div className="flex justify-between">
                      <span>Bugün:</span>
                      <span className="font-semibold text-white">{stats.today} karşılaştırma</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bu ay:</span>
                      <span className="font-semibold text-white">{stats.thisMonth} karşılaştırma</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Toplam:</span>
                      <span className="font-semibold text-white">{stats.total} karşılaştırma</span>
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <h3 className="font-semibold text-red-200 mb-3">Tehlikeli Bölge</h3>
                  <button
                    onClick={() => {
                      if (confirm('API Key silinsin mi?')) {
                        onClearKey()
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-red-200 font-medium transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    Tüm Verileri Sil
                  </button>
                </div>

                {/* Footer */}
                <div className="text-center text-white/50 text-sm pt-4 border-t border-white/10">
                  <p>ProductCompare AI v1.0</p>
                  <p className="mt-1">Made with ❤️</p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
