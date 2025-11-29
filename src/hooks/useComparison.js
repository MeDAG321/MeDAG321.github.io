import { useState } from 'react'
import { compareProducts } from '../utils/openai'

export default function useComparison(apiKey) {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const compare = async (product1, product2, category) => {
    setIsLoading(true)
    setError(null)

    try {
      const comparisonResult = await compareProducts(
        apiKey,
        product1,
        product2,
        category
      )

      setResult({
        product1,
        product2,
        category,
        content: comparisonResult,
        timestamp: new Date().toISOString()
      })
    } catch (err) {
      setError(err.message || 'Karşılaştırma yapılırken hata oluştu')
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setResult(null)
    setError(null)
  }

  return { compare, isLoading, result, error, reset }
}
