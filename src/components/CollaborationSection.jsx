export default function CollaborationSection() {
  return (
    <section id="collaboration" className="py-20 px-4 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-5xl font-bold mb-6">
              Collaboration is partnership
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We believe in the power of working together. Our collaborative approach brings diverse perspectives and expertise to solve complex challenges. When we partner with you, we're committed to your success and growth.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Transparent Communication</h3>
                  <p className="text-gray-600">Open dialogue and honest feedback drive better outcomes</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Shared Vision</h3>
                  <p className="text-gray-600">Aligned goals and mutual commitment to excellence</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Continuous Support</h3>
                  <p className="text-gray-600">We're here every step of your journey to success</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative h-96">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Main center circle */}
              <div className="w-48 h-48 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full flex items-center justify-center text-white shadow-2xl">
                <div className="text-center">
                  <div className="text-5xl mb-2">🤝</div>
                  <p className="font-bold text-lg">Partnership</p>
                </div>
              </div>

              {/* Surrounding circles */}
              <div className="absolute top-0 left-12 w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
                💡
              </div>
              <div className="absolute top-8 right-8 w-28 h-28 bg-yellow-400 rounded-full flex items-center justify-center text-white text-4xl shadow-lg">
                🎯
              </div>
              <div className="absolute bottom-8 left-0 w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
                🚀
              </div>
              <div className="absolute bottom-0 right-12 w-28 h-28 bg-purple-500 rounded-full flex items-center justify-center text-white text-4xl shadow-lg">
                ⭐
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
