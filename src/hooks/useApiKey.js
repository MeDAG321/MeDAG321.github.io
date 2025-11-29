import { useState, useEffect } from 'react'
import { encryptKey, decryptKey } from '../utils/encryption'
import { validateOpenAIKey } from '../utils/openai'

export default function useApiKey() {
  const [apiKey, setApiKey] = useState(null)
  const [isValidKey, setIsValidKey] = useState(false)

  useEffect(() => {
    const savedKey = localStorage.getItem('openai_key')
    if (savedKey) {
      try {
        const decrypted = decryptKey(savedKey)
        setApiKey(decrypted)
        setIsValidKey(true)
      } catch (error) {
        console.error('Key decryption failed:', error)
        localStorage.removeItem('openai_key')
      }
    }
  }, [])

  const saveApiKey = async (key) => {
    try {
      const isValid = await validateOpenAIKey(key)
      if (!isValid) {
        return false
      }

      const encrypted = encryptKey(key)
      localStorage.setItem('openai_key', encrypted)
      setApiKey(key)
      setIsValidKey(true)

      updateUsageStats()
      return true
    } catch (error) {
      console.error('Key validation failed:', error)
      return false
    }
  }

  const clearApiKey = () => {
    localStorage.removeItem('openai_key')
    localStorage.removeItem('usage_stats')
    setApiKey(null)
    setIsValidKey(false)
  }

  const updateUsageStats = () => {
    const stats = JSON.parse(localStorage.getItem('usage_stats') || '{"total": 0, "thisMonth": 0, "today": 0}')
    const today = new Date().toDateString()

    if (stats.lastUsed !== today) {
      stats.today = 0
    }

    stats.total += 1
    stats.thisMonth += 1
    stats.today += 1
    stats.lastUsed = today

    localStorage.setItem('usage_stats', JSON.stringify(stats))
  }

  return { apiKey, isValidKey, saveApiKey, clearApiKey }
}
