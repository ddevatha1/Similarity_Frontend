import { useState } from 'react'
import SearchSection from './components/SearchSection.jsx'
import ResultsSection from './components/ResultsSection.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { AlertCircle } from 'lucide-react'
import './App.css'

function App() {
  const [results, setResults] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentQuery, setCurrentQuery] = useState('')

  const handleSearch = async (industry) => {
    setIsLoading(true)
    setError(null)
    setCurrentQuery(industry)
    
    try {
      const response = await fetch('/api/match-lite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ industry }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      setResults(data)
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to search for profiles. Please try again.')
      setResults(null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Main Container */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-12">
          <SearchSection onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-8 max-w-4xl mx-auto">
            <Alert variant="destructive" className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-red-800">
                {error}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Results Section */}
        {results && !isLoading && (
          <div className="animate-in fade-in-50 duration-500">
            <ResultsSection results={results} query={currentQuery} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center space-x-2 text-blue-600">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-lg font-medium">Analyzing profiles...</span>
            </div>
            <p className="text-gray-500 mt-2">This may take a moment while we load the AI models</p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 text-sm">
          <p>Powered by Word2Vec semantic similarity and advanced NLP</p>
        </footer>
      </div>
    </div>
  )
}

export default App

