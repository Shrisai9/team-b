'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface Fixture {
  id: number
  opponent: string
  date: string
  location: string
  tournament?: string
  status: string
  final_score?: string
  goal_scorers?: string
}

export default function AdminFixtures() {
  const [fixtures, setFixtures] = useState<Fixture[]>([])
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<any>(null)
  const [editingFixture, setEditingFixture] = useState<Fixture | null>(null)
  const [formData, setFormData] = useState({
    opponent: '',
    date: '',
    location: '',
    tournament: '',
    status: 'upcoming',
    final_score: '',
    goal_scorers: ''
  })

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      if (!session) {
        window.location.href = '/admin'
        return
      }
      fetchFixtures()
    }

    getSession()
  }, [])

  const fetchFixtures = async () => {
    const { data, error } = await supabase
      .from('fixtures')
      .select('*')
      .order('date', { ascending: false })

    if (error) {
      console.error('Error fetching fixtures:', error)
    } else {
      setFixtures(data || [])
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const fixtureData = {
      opponent: formData.opponent,
      date: formData.date,
      location: formData.location,
      tournament: formData.tournament || null,
      status: formData.status,
      final_score: formData.final_score || null,
      goal_scorers: formData.goal_scorers || null
    }

    if (editingFixture) {
      const { error } = await supabase
        .from('fixtures')
        .update(fixtureData)
        .eq('id', editingFixture.id)

      if (error) {
        alert('Error updating fixture: ' + error.message)
      } else {
        setEditingFixture(null)
        fetchFixtures()
      }
    } else {
      const { error } = await supabase
        .from('fixtures')
        .insert([fixtureData])

      if (error) {
        alert('Error adding fixture: ' + error.message)
      } else {
        fetchFixtures()
      }
    }

    setFormData({
      opponent: '',
      date: '',
      location: '',
      tournament: '',
      status: 'upcoming',
      final_score: '',
      goal_scorers: ''
    })
  }

  const handleEdit = (fixture: Fixture) => {
    setEditingFixture(fixture)
    setFormData({
      opponent: fixture.opponent,
      date: fixture.date.split('T')[0], // Format for date input
      location: fixture.location,
      tournament: fixture.tournament || '',
      status: fixture.status,
      final_score: fixture.final_score || '',
      goal_scorers: fixture.goal_scorers || ''
    })
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this fixture?')) {
      const { error } = await supabase
        .from('fixtures')
        .delete()
        .eq('id', id)

      if (error) {
        alert('Error deleting fixture: ' + error.message)
      } else {
        fetchFixtures()
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!session) {
    return <div className="text-center">Please login first</div>
  }

  if (loading) {
    return <div className="text-center">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-green mb-8">Manage Fixtures</h1>

      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg border border-neon-green mb-8">
        <h2 className="text-xl font-bold text-neon-green mb-4">
          {editingFixture ? 'Edit Fixture' : 'Add New Fixture'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Opponent</label>
            <input
              type="text"
              name="opponent"
              value={formData.opponent}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Tournament</label>
            <input
              type="text"
              name="tournament"
              value={formData.tournament}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            >
              <option value="upcoming">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Final Score</label>
            <input
              type="text"
              name="final_score"
              value={formData.final_score}
              onChange={handleChange}
              placeholder="e.g., 2-1"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">Goal Scorers</label>
            <textarea
              name="goal_scorers"
              value={formData.goal_scorers}
              onChange={handleChange}
              placeholder="Comma-separated list of goal scorers"
              rows={3}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            type="submit"
            className="bg-neon-green text-black px-4 py-2 rounded hover:bg-green-400"
          >
            {editingFixture ? 'Update Fixture' : 'Add Fixture'}
          </button>
          {editingFixture && (
            <button
              type="button"
              onClick={() => {
                setEditingFixture(null)
                setFormData({
                  opponent: '',
                  date: '',
                  location: '',
                  tournament: '',
                  status: 'upcoming',
                  final_score: '',
                  goal_scorers: ''
                })
              }}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-gray-800 rounded-lg border border-neon-green overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Opponent</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Location</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Score</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-600">
            {fixtures.map((fixture) => (
              <tr key={fixture.id}>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-white">{fixture.opponent}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">
                  {new Date(fixture.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{fixture.location}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300 capitalize">{fixture.status}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{fixture.final_score || '-'}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleEdit(fixture)}
                    className="text-neon-green hover:text-green-400 mr-4"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(fixture.id)}
                    className="text-red-500 hover:text-red-400"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
