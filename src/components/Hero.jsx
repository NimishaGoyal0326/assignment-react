export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-indigo-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                The thinkers and change-changers
              </span>
              <span className="text-4xl ml-2 inline-block animate-bounce">🚀</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Join Quo with the world's most innovative minds collaborating to shape tomorrow.
            </p>
            <button className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition transform hover:scale-105">
              Start Collaborating
            </button>
          </div>

          {/* Right Side - Colorful Circles */}
          <div className="relative h-80 md:h-96">
            {/* Green circle with S */}
            <div className="absolute top-0 left-0 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg hover:shadow-2xl transition transform hover:scale-110 animate-fade-in" style={{animationDelay: '0.1s'}}>
              S
            </div>
            
            {/* Gray circle with G */}
            <div className="absolute top-8 right-0 w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg hover:shadow-2xl transition transform hover:scale-110 animate-fade-in" style={{animationDelay: '0.2s'}}>
              G
            </div>
            
            {/* Purple circle with P */}
            <div className="absolute top-32 left-12 w-24 h-24 bg-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg hover:shadow-2xl transition transform hover:scale-110 animate-fade-in" style={{animationDelay: '0.3s'}}>
              P
            </div>

            {/* Red-pink circle with emoji/icon */}
            <div className="absolute bottom-20 left-0 w-28 h-28 bg-red-500 rounded-full flex items-center justify-center text-white text-4xl shadow-lg hover:shadow-2xl transition transform hover:scale-110 animate-fade-in" style={{animationDelay: '0.4s'}}>
              🎯
            </div>

            {/* Yellow circle with emoji */}
            <div className="absolute bottom-0 right-20 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-110 font-bold animate-fade-in" style={{animationDelay: '0.5s'}}>
              Y
            </div>

            {/* Indigo circle with J */}
            <div className="absolute bottom-32 right-0 w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg hover:shadow-2xl transition transform hover:scale-110 animate-fade-in" style={{animationDelay: '0.6s'}}>
              J
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
