import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Supercharge your pharma expertise. Strengthen every collaboration.
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Human-backed AI agents that provide instant expert consultation, elevate your skills across disciplines, 
            and help you deliver clearer guidance that benefits both your team and agency partners.
          </p>
          <Link 
            href="/demo" 
            className="btn-primary text-lg px-8 py-4 rounded-xl hover:scale-105 transform transition-all duration-200 inline-block"
          >
            Enhance My Expertise
          </Link>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-pharma-trust rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Strengthen Agency Relationships</h3>
            <p className="text-gray-600">Become a better-informed client who collaborates more effectively with agency partners</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-pharma-innovation rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Accelerate Decision-Making</h3>
            <p className="text-gray-600">Instant expert consultation that speeds up your workflows and builds confidence</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-pharma-professional rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Enhance Internal Expertise</h3>
            <p className="text-gray-600">Provide clearer guidance and faster feedback across disciplines</p>
          </div>
        </div>
      </div>
    </div>
  )
}