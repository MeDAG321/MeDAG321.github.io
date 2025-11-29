import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { ArrowLeft, Copy, Share2, Heart } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ResultDisplay({ result, onNewComparison }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(result.content)
    toast.success('📋 Kopyalandı!')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${result.product1} vs ${result.product2}`,
        text: result.content
      })
    } else {
      handleCopy()
    }
  }

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={onNewComparison}
          className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/20 text-white font-medium transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Yeni Karşılaştırma
        </button>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/20 text-white font-medium transition-all"
        >
          <Copy className="w-5 h-5" />
          Kopyala
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/20 text-white font-medium transition-all"
        >
          <Share2 className="w-5 h-5" />
          Paylaş
        </button>

        <button
          className="flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-white/20 text-white font-medium transition-all"
        >
          <Heart className="w-5 h-5" />
          Favorilere Ekle
        </button>
      </div>

      {/* Result Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 shadow-2xl"
      >
        <div className="markdown-content">
          <ReactMarkdown>{result.content}</ReactMarkdown>
        </div>
      </motion.div>
    </div>
  )
}
