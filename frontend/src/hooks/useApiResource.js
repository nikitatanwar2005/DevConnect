import { useEffect, useState } from 'react'
import { getApiErrorMessage } from '../services/api.js'

function useApiResource(load, fallbackData, transform, resourceName) {
  const [data, setData] = useState(fallbackData)
  const [isLoading, setIsLoading] = useState(true)
  const [isUsingSampleData, setIsUsingSampleData] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadResource() {
      setIsLoading(true)
      setError('')

      try {
        const response = await load()
        const items = transform(response)

        if (!active) {
          return
        }

        if (items.length === 0) {
          setData(fallbackData)
          setIsUsingSampleData(true)
        } else {
          setData(items)
          setIsUsingSampleData(false)
        }
      } catch (requestError) {
        if (active) {
          setData(fallbackData)
          setIsUsingSampleData(true)
          setError(getApiErrorMessage(requestError))
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    loadResource()

    return () => {
      active = false
    }
  }, [fallbackData, load, resourceName, transform])

  return { data, isLoading, isUsingSampleData, error, resourceName }
}

export default useApiResource
