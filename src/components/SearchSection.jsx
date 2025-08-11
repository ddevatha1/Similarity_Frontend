import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Search, Loader2, Sparkles } from 'lucide-react'

const SearchSection = ({ onSearch, isLoading }) => {
  const [industry, setIndustry] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (industry.trim()) {
      onSearch(industry.trim())
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          AI Profile Matcher
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover professional profiles that match your industry preferences using advanced semantic similarity analysis
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <Input
            type="text"
            placeholder="Enter your preferred industry (e.g., Technology, Healthcare, Finance, Marketing)"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            className="pl-12 pr-4 py-6 text-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl shadow-sm transition-all duration-200"
          />
        </div>
        
        <div className="flex justify-center">
          <Button
            type="submit"
            disabled={!industry.trim() || isLoading}
            className="px-8 py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Finding Matches...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Find Matches
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Quick suggestions */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500 mb-3">Popular searches:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['Technology', 'Healthcare', 'Finance', 'Marketing', 'Design', 'Data Science'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setIndustry(suggestion)}
              disabled={isLoading}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SearchSection

