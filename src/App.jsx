import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import ApiKeyModal from './components/ApiKeyModal'
import CompareForm from './components/CompareForm'
import LoadingScreen from './components/LoadingScreen'
import ResultDisplay from './components/ResultDisplay'
import SettingsModal from './components/SettingsModal'
import PopularComparisons from './components/PopularComparisons'
import AffiliateLinks from './components/AffiliateLinks'
import useApiKey from './hooks/useApiKey'
import useComparison from './hooks/useComparison'
import toast from 'react-hot-toast'

function App() {
  const { apiKey, isValidKey, saveApiKey, clearApiKey } = useApiKey()
  const { compare, isLoading, result, error, reset } = useComparison(apiKey)

  const [showApiKeyModal, setShowApiKeyModal] = useState(!isValidKey)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    if (!isValidKey) {
      setShowApiKeyModal(true)
    }
  }, [isValidKey])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const handleApiKeySubmit = async (key) => {
    const success = await saveApiKey(key)
    if (success) {
      setShowApiKeyModal(false)
      toast.success('✅ API Key başarıyla kaydedildi!')
    } else {
      toast.error('❌ Geçersiz API Key!')
    }
  }

  const handleCompare = async (product1, product2, category) => {
    await compare(product1, product2, category)
  }

  const handleNewComparison = () => {
    reset()
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header onSettingsClick={() => setShowSettings(true)} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <LoadingScreen key="loading" />
          ) : result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="space-y-6"
            >
              <ResultDisplay
                result={result}
                onNewComparison={handleNewComparison}
              />
              <AffiliateLinks
                product1={result.product1}
                product2={result.product2}
              />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="space-y-8"
            >
              <CompareForm onCompare={handleCompare} />
              <PopularComparisons onSelect={handleCompare} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => !isValidKey ? null : setShowApiKeyModal(false)}
        onSubmit={handleApiKeySubmit}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        apiKey={apiKey}
        onClearKey={() => {
          clearApiKey()
          setShowApiKeyModal(true)
          setShowSettings(false)
          toast.success('API Key silindi')
        }}
      />
    </div>
  )
}

export default App
