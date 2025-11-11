import { supabase } from '@/lib/supabase'

export default async function Fixtures() {
  const { data: fixtures } = await supabase
    .from('fixtures')
    .select('*')
    .eq('status', 'upcoming')
    .order('date')

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-red mb-8">Upcoming Fixtures</h1>
      <div className="space-y-4">
        {fixtures?.map((fixture: any) => (
          <div key={fixture.id} className="bg-gray-800 p-6 rounded-lg border border-neon-red">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-neon-red">TEAM B Provisionals vs {fixture.opponent}</h2>
                <p className="text-gray-300">{fixture.location}</p>
                {fixture.tournament && (
                  <p className="text-sm text-gray-400">Tournament: {fixture.tournament}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-neon-red">{new Date(fixture.date).toLocaleDateString()}</p>
                <p className="text-sm text-gray-400">{new Date(fixture.date).toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        ))}
        {(!fixtures || fixtures.length === 0) && (
          <p className="text-gray-400 text-center">No upcoming fixtures</p>
        )}
      </div>
    </div>
  )
}
