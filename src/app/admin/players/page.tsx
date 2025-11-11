'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

interface Player {
  id: number
  name: string
  jersey_number: number
  position: string
  matches: number
  goals: number
  assists: number
  cards_yellow: number
  cards_red: number
  image_url?: string
}

export default function AdminPlayers() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<any>(null)
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    jersey_number: '',
    position: '',
    matches: '',
    goals: '',
    assists: '',
    cards_yellow: '',
    cards_red: '',
    image_url: ''
  })

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      if (!session) {
        window.location.href = '/admin'
        return
      }
      fetchPlayers()
    }

    getSession()
  }, [])

  const fetchPlayers = async () => {
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .order('jersey_number')

    if (error) {
      console.error('Error fetching players:', error)
    } else {
      setPlayers(data || [])
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const playerData = {
      name: formData.name,
      jersey_number: parseInt(formData.jersey_number),
      position: formData.position,
      matches: parseInt(formData.matches) || 0,
      goals: parseInt(formData.goals) || 0,
      assists: parseInt(formData.assists) || 0,
      cards_yellow: parseInt(formData.cards_yellow) || 0,
      cards_red: parseInt(formData.cards_red) || 0,
      image_url: formData.image_url || null
    }

    if (editingPlayer) {
      const { error } = await supabase
        .from('players')
        .update(playerData)
        .eq('id', editingPlayer.id)

      if (error) {
        alert('Error updating player: ' + error.message)
      } else {
        setEditingPlayer(null)
        fetchPlayers()
      }
    } else {
      const { error } = await supabase
        .from('players')
        .insert([playerData])

      if (error) {
        alert('Error adding player: ' + error.message)
      } else {
        fetchPlayers()
      }
    }

    setFormData({
      name: '',
      jersey_number: '',
      position: '',
      matches: '',
      goals: '',
      assists: '',
      cards_yellow: '',
      cards_red: '',
      image_url: ''
    })
  }

  const handleEdit = (player: Player) => {
    setEditingPlayer(player)
    setFormData({
      name: player.name,
      jersey_number: player.jersey_number.toString(),
      position: player.position,
      matches: player.matches.toString(),
      goals: player.goals.toString(),
      assists: player.assists.toString(),
      cards_yellow: player.cards_yellow.toString(),
      cards_red: player.cards_red.toString(),
      image_url: player.image_url || ''
    })
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this player?')) {
      const { error } = await supabase
        .from('players')
        .delete()
        .eq('id', id)

      if (error) {
        alert('Error deleting player: ' + error.message)
      } else {
        fetchPlayers()
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      <h1 className="text-3xl font-bold text-neon-green mb-8">Manage Players</h1>

      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg border border-neon-green mb-8">
        <h2 className="text-xl font-bold text-neon-green mb-4">
          {editingPlayer ? 'Edit Player' : 'Add New Player'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Jersey Number</label>
            <input
              type="number"
              name="jersey_number"
              value={formData.jersey_number}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Position</label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Matches</label>
            <input
              type="number"
              name="matches"
              value={formData.matches}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Goals</label>
            <input
              type="number"
              name="goals"
              value={formData.goals}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Assists</label>
            <input
              type="number"
              name="assists"
              value={formData.assists}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Yellow Cards</label>
            <input
              type="number"
              name="cards_yellow"
              value={formData.cards_yellow}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Red Cards</label>
            <input
              type="number"
              name="cards_red"
              value={formData.cards_red}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">Image URL</label>
            <input
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            type="submit"
            className="bg-neon-green text-black px-4 py-2 rounded hover:bg-green-400"
          >
            {editingPlayer ? 'Update Player' : 'Add Player'}
          </button>
          {editingPlayer && (
            <button
              type="button"
              onClick={() => {
                setEditingPlayer(null)
                setFormData({
                  name: '',
                  jersey_number: '',
                  position: '',
                  matches: '',
                  goals: '',
                  assists: '',
                  cards_yellow: '',
                  cards_red: '',
                  image_url: ''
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
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Jersey</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Position</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Goals</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-600">
            {players.map((player) => (
              <tr key={player.id}>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-white">{player.name}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">#{player.jersey_number}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{player.position}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">{player.goals}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleEdit(player)}
                    className="text-neon-green hover:text-green-400 mr-4"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(player.id)}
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
