import { Card, CardContent, CardHeader } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { MapPin, Linkedin, TrendingUp } from 'lucide-react'

const ProfileCard = ({ profile }) => {
  const {
    name,
    headline,
    location,
    industry,
    skills = [],
    summary,
    similarity_percentage
  } = profile

  // Get similarity color based on percentage
  const getSimilarityColor = (percentage) => {
    if (percentage >= 90) return 'bg-green-500'
    if (percentage >= 80) return 'bg-green-400'
    if (percentage >= 70) return 'bg-yellow-500'
    if (percentage >= 60) return 'bg-orange-500'
    return 'bg-red-500'
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {/* Avatar placeholder */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
              {name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                {name}
              </h3>
              <p className="text-sm text-gray-600 font-medium">{headline}</p>
            </div>
          </div>
          
          {/* Similarity score */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                {similarity_percentage}%
              </span>
            </div>
            <div className={`w-3 h-3 rounded-full ${getSimilarityColor(similarity_percentage)}`}></div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        {/* Location and LinkedIn */}
        <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn Profile</span>
          </div>
        </div>
        
        {/* Industry */}
        <div className="mb-3">
          <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
            {industry}
          </Badge>
        </div>
        
        {/* Skills */}
        {skills && skills.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {skills.slice(0, 4).map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="text-xs bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                >
                  {skill}
                </Badge>
              ))}
              {skills.length > 4 && (
                <Badge variant="outline" className="text-xs bg-gray-50 text-gray-500">
                  +{skills.length - 4} more
                </Badge>
              )}
            </div>
          </div>
        )}
        
        {/* Summary */}
        {summary && (
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
            {summary}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default ProfileCard

