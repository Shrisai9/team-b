'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setLoading(false)
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    }
  }



  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  if (loading) {
    return <div className="text-center">Loading...</div>
  }

  if (!session) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-neon-green mb-8">Admin Login</h1>
        <div className="max-w-md mx-auto">
          <form onSubmit={handleLogin} className="bg-gray-800 p-6 rounded-lg border border-neon-green">
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                required
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-neon-green text-black py-2 px-4 rounded-md hover:bg-green-400"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-neon-green">Admin Panel</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a
          href="/admin/players"
          className="bg-gray-800 p-6 rounded-lg border border-neon-green hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-xl font-bold text-neon-green mb-2">Manage Players</h2>
          <p className="text-gray-300">Add, edit, or remove player information</p>
        </a>

        <a
          href="/admin/fixtures"
          className="bg-gray-800 p-6 rounded-lg border border-neon-green hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-xl font-bold text-neon-green mb-2">Manage Fixtures</h2>
          <p className="text-gray-300">Schedule matches and update results</p>
        </a>

        <a
          href="/admin/results"
          className="bg-gray-800 p-6 rounded-lg border border-neon-green hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-xl font-bold text-neon-green mb-2">Manage Results</h2>
          <p className="text-gray-300">Update match results and statistics</p>
        </a>
      </div>
    </div>
  )
}
