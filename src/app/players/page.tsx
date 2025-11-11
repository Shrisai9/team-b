import Image from 'next/image'

export default function Players() {
  // Static player data - will be replaced with database data once images are added
  const players = [
    { id: 1, name: 'Saurabh Patil', position: 'Striker', jersey_number: 1, image_url: null },
    { id: 2, name: 'Rutik Raut', position: 'Striker', jersey_number: 2, image_url: null },
    { id: 3, name: 'Kunal Gandhe', position: 'Midfielder', jersey_number: 3, image_url: null },
    { id: 4, name: 'Neo', position: 'Midfielder', jersey_number: 4, image_url: null },
    { id: 5, name: 'Om Bandal', position: 'Goalkeeper', jersey_number: 5, image_url: null },
    { id: 6, name: 'Kartik Gandhe', position: 'Defender', jersey_number: 6, image_url: null },
    { id: 7, name: 'Yash Kangale', position: 'Defender', jersey_number: 7, image_url: null },
    { id: 8, name: 'Vipul Kale', position: 'Defender', jersey_number: 8, image_url: null },
    { id: 9, name: 'Shrisai Bandal', position: 'Can play at any position as per requirement', jersey_number: 9, image_url: null },
    { id: 10, name: 'Viraj Waghole', position: 'Can play at any position as per requirement', jersey_number: 10, image_url: null },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-green mb-8">Players</h1>

      {/* Individual Player Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => (
          <div key={player.id} className="bg-gray-800 p-6 rounded-lg border border-neon-green">
            {player.image_url ? (
              <Image
                src={player.image_url}
                alt={player.name}
                width={150}
                height={150}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            ) : (
              <div className="w-full h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-sm">Photo coming soon</span>
              </div>
            )}
            <h2 className="text-xl font-bold text-neon-green">{player.name}</h2>
            <p className="text-gray-300">Jersey: #{player.jersey_number}</p>
            <p className="text-gray-300">Position: {player.position}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Matches</p>
                <p className="text-neon-green font-bold">-</p>
              </div>
              <div>
                <p className="text-gray-400">Goals</p>
                <p className="text-neon-green font-bold">-</p>
              </div>
              <div>
                <p className="text-gray-400">Assists</p>
                <p className="text-neon-green font-bold">-</p>
              </div>
              <div>
                <p className="text-gray-400">Yellow Cards</p>
                <p className="text-yellow-500 font-bold">-</p>
              </div>
              <div>
                <p className="text-gray-400">Red Cards</p>
                <p className="text-red-500 font-bold">-</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
