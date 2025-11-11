import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { createClient } from '@/lib/supabase'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TEAM B Provisionals',
  description: 'Official website of TEAM B Provisionals football club',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const isAdmin = session?.user?.email === 'shrisaibandal@gmail.com'

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-900 text-white min-h-screen`}>
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-neon-red/20 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center items-center h-16">
              <div className="flex items-center space-x-8">
                <img src="/images/logo/logo.png" alt="TEAM B Provisionals Logo" className="h-12 w-auto mr-4" />
                <h1 className="text-2xl font-bold gradient-text animate-pulse-neon cursor-pointer transform hover:scale-105 transition-transform duration-300">
                  TEAM B Provisionals
                </h1>
                <div className="hidden md:flex items-center space-x-1">
                  <a href="/" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">Home</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  <a href="/players" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">Players</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  <a href="/fixtures" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">Fixtures</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  <a href="/results" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">Results</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  <a href="/youtube" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">YouTube</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  <a href="/contact" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline">
                    <span className="relative z-10">Contact</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                  {isAdmin && (
                    <a href="/admin" className="nav-link text-gray-300 hover:text-neon-red px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-neon-red/10 hover:shadow-neon hover:scale-105 relative overflow-hidden group no-underline border border-neon-red/30">
                      <span className="relative z-10">Admin</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-neon-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                    </a>
                  )}
                </div>
              </div>
              {/* Mobile menu button */}
              <div className="md:hidden absolute right-4 flex items-center">
                <button className="text-gray-300 hover:text-neon-red p-2 rounded-lg transition-colors duration-200">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 pt-20">
          {children}
        </main>
      </body>
    </html>
  )
}
