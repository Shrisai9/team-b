'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface Result {
  id: number
  opponent: string
  date: string
  location: string
  tournament?: string
  final_score?: string
  goal_scorers?: string
}

export default function AdminResults() {
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      if (!session) {
        window.location.href = '/admin'
        return
      }
      fetchResults()
    }

    getSession()
  }, [])

  const fetchResults = async () => {
    const { data, error } = await supabase
      .from('fixtures')
      .select('*')
      .eq('status', 'completed')
      .order('date', { ascending: false })

    if (error) {
      console.error('Error fetching results:', error)
    } else {
      setResults(data || [])
    }
    setLoading(false)
  }

  const handleStatusChange = async (id: number, newStatus: string) => {
    const { error } = await supabase
      .from('fixtures')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) {
      alert('Error updating status: ' + error.message)
    } else {
      fetchResults()
    }
  }

  if (!session) {
    return <div className="text-center">Please login first</div>
  }

  if (loading) {
    return <div className="text-center">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-green mb-8">Manage Results</h1>

      <div className="bg-gray-800 rounded-lg border border-neon-green overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Opponent</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Location</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Score</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Goal Scorers</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-600">
            {results.map((result) => (
              <tr key={result.id}>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-white">{result.opponent}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">
                  {new Date(result.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{result.location}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{result.final_score || '-'}</td>
                <td className="px-4 py-4 text-sm text-gray-300">{result.goal_scorers || '-'}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <select
                    value="completed"
                    onChange={(e) => handleStatusChange(result.id, e.target.value)}
                    className="bg-gray-700 text-white px-2 py-1 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-neon-green"
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {results.length === 0 && (
        <p className="text-gray-400 text-center mt-8">No completed matches found</p>
      )}
    </div>
  )
}
