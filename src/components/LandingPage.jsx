import React from 'react'

const LandingPage = () => {
  return (
    <main
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"
      style={{
        backgroundImage: "url('/HERO_IMG.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}>
      
      {/* Gradient overlay for better visual appeal */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-blue-900/30 to-purple-900/40"></div>
      
      {/* Animated background elements - hidden on mobile for performance */}
      <div className="absolute inset-0 overflow-hidden hidden lg:block">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-20 pb-8">
        {/* Church Logo */}
        <div className="mb-6 lg:mb-8 animate-bounce">
          <div className="relative group">
            <img 
              src="/RCCG_LOGO.jpg" 
              alt="RCCG Logo" 
              className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full border-4 border-white/30 shadow-2xl group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        </div>
        
        {/* Main Heading */}
        <h1 className="text-white font-extrabold text-4xl sm:text-5xl lg:text-7xl xl:text-8xl mb-4 lg:mb-6 tracking-wide drop-shadow-2xl animate-fade-in px-2">
          Welcome To
          <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Church
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-white/90 text-lg sm:text-xl lg:text-2xl mb-6 lg:mb-8 max-w-4xl leading-relaxed drop-shadow-lg animate-fade-in-delay px-4">
          Experience the love and grace of God in our welcoming community. 
          Join us every Sunday for an inspiring worship service.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 lg:mb-8 animate-fade-in-delay-2 justify-center items-center">
          <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-8 py-4 rounded-full shadow-2xl hover:from-purple-600 hover:to-blue-600 transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-purple-500/25 border border-white/20 backdrop-blur-sm active:scale-95 min-w-[200px]">
            Join Us This Sunday
          </button>
          <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-white/20 transition-all duration-300 text-lg transform hover:scale-105 border border-white/30 active:scale-95 min-w-[200px]">
            Learn More
          </button>
        </div>
        
        {/* Additional Info - Mobile Optimized */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mt-8 lg:mt-12 animate-fade-in-delay-3 w-full max-w-5xl">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group active:scale-95">
            <div className="text-2xl lg:text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">⏰</div>
            <h3 className="text-white font-semibold mb-2 text-sm lg:text-base">Service Times</h3>
            <p className="text-white/80 text-xs lg:text-sm">Sunday 9:00 AM & 11:00 AM</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group active:scale-95">
            <div className="text-2xl lg:text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">📍</div>
            <h3 className="text-white font-semibold mb-2 text-sm lg:text-base">Location</h3>
            <p className="text-white/80 text-xs lg:text-sm">123 Church Street, City</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 lg:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 group active:scale-95 sm:col-span-2 lg:col-span-1">
            <div className="text-2xl lg:text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">👥</div>
            <h3 className="text-white font-semibold mb-2 text-sm lg:text-base">Community</h3>
            <p className="text-white/80 text-xs lg:text-sm">Welcoming & Inclusive</p>
          </div>
        </div>

        {/* Mobile Quick Actions */}
        <div className="lg:hidden mt-8 space-y-3 animate-fade-in-delay-3 w-full max-w-md">
          <button className="w-full bg-white/5 backdrop-blur-sm text-white font-medium py-3 rounded-lg border border-white/20 active:scale-95 transition-all duration-200">
            📱 Get Directions
          </button>
          <button className="w-full bg-white/5 backdrop-blur-sm text-white font-medium py-3 rounded-lg border border-white/20 active:scale-95 transition-all duration-200">
            📞 Call Us
          </button>
        </div>
      </div>
      
      {/* Scroll indicator - hidden on mobile */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden lg:block">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Mobile Swipe Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 lg:hidden">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-white/50 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white/30 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
          <div className="w-2 h-2 bg-white/20 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </main>
  )
}

export default LandingPage