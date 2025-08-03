import React, { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/10 backdrop-blur-md shadow-lg border-b border-white/20' 
          : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 sm:gap-3 group">
            <div className="relative">
              <img
                src="/RCCG_LOGO.jpg"
                alt="RCCG Logo"
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain rounded-full border-2 border-white/30 shadow-lg group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </div>
            <span className="font-bold text-base sm:text-xl text-white tracking-wide drop-shadow-lg group-hover:text-blue-200 transition-colors duration-300">
              RCCG SEED OF LIFE
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            <li>
              <a
                className="text-white font-medium hover:text-blue-300 transition-all duration-300 relative group"
                href="#"
              >
                HOME
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                className="text-white font-medium hover:text-blue-300 transition-all duration-300 relative group"
                href="#"
              >
                ABOUT
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                className="text-white font-medium hover:text-blue-300 transition-all duration-300 relative group"
                href="#"
              >
                BLOGS
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                className="text-white font-medium hover:text-blue-300 transition-all duration-300 relative group"
                href="#"
              >
                SERVICES
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                className="text-white font-medium hover:text-blue-300 transition-all duration-300 relative group"
                href="#"
              >
                CONTACT
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          </ul>

          {/* Desktop Sign In Button */}
          <div className="hidden lg:block">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:from-purple-600 hover:to-blue-600 hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 border border-white/20 backdrop-blur-sm">
              Sign In
            </button>
          </div>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isSidebarOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isSidebarOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isSidebarOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </nav>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white/10 backdrop-blur-md border-l border-white/20 z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
        isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/20">
            <div className="flex items-center gap-3">
              <img
                src="/RCCG_LOGO.jpg"
                alt="RCCG Logo"
                className="h-10 w-10 object-contain rounded-full border-2 border-white/30"
              />
              <span className="font-bold text-lg text-white drop-shadow-lg">
                RCCG SEED OF LIFE
              </span>
            </div>
            <button
              onClick={closeSidebar}
              className="text-white hover:text-blue-300 transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 p-6">
            <ul className="space-y-6">
              <li>
                <a
                  onClick={closeSidebar}
                  className="flex items-center text-white font-medium hover:text-blue-300 transition-all duration-300 py-3 border-b border-white/10"
                  href="#"
                >
                  <span className="mr-3">🏠</span>
                  HOME
                </a>
              </li>
              <li>
                <a
                  onClick={closeSidebar}
                  className="flex items-center text-white font-medium hover:text-blue-300 transition-all duration-300 py-3 border-b border-white/10"
                  href="#"
                >
                  <span className="mr-3">ℹ️</span>
                  ABOUT
                </a>
              </li>
              <li>
                <a
                  onClick={closeSidebar}
                  className="flex items-center text-white font-medium hover:text-blue-300 transition-all duration-300 py-3 border-b border-white/10"
                  href="#"
                >
                  <span className="mr-3">📝</span>
                  BLOGS
                </a>
              </li>
              <li>
                <a
                  onClick={closeSidebar}
                  className="flex items-center text-white font-medium hover:text-blue-300 transition-all duration-300 py-3 border-b border-white/10"
                  href="#"
                >
                  <span className="mr-3">⛪</span>
                  SERVICES
                </a>
              </li>
              <li>
                <a
                  onClick={closeSidebar}
                  className="flex items-center text-white font-medium hover:text-blue-300 transition-all duration-300 py-3 border-b border-white/10"
                  href="#"
                >
                  <span className="mr-3">📞</span>
                  CONTACT
                </a>
              </li>
            </ul>
          </nav>

          {/* Sidebar Footer */}
          <div className="p-6 border-t border-white/20">
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-full shadow-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 border border-white/20">
              Sign In
            </button>
            
            {/* Quick Info */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center text-white/80 text-sm">
                <span className="mr-2">⏰</span>
                Sunday 9:00 AM & 11:00 AM
              </div>
              <div className="flex items-center text-white/80 text-sm">
                <span className="mr-2">📍</span>
                123 Church Street, City
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar