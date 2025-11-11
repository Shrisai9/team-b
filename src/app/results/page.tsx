import { supabase } from '@/lib/supabase'

export default async function Results() {
  const { data: results } = await supabase
    .from('fixtures')
    .select('*')
    .eq('status', 'completed')
    .order('date', { ascending: false })

  return (
    <div>
      <h1 className="text-3xl font-bold text-neon-green mb-8">Match Results</h1>
      <div className="space-y-4">
        {results?.map((result: any) => (
          <div key={result.id} className="bg-gray-800 p-6 rounded-lg border border-neon-green">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-neon-green">TEAM B Provisionals vs {result.opponent}</h2>
                <p className="text-gray-300">{result.location}</p>
                {result.tournament && (
                  <p className="text-sm text-gray-400">Tournament: {result.tournament}</p>
                )}
                {result.goal_scorers && (
                  <p className="text-sm mt-2 text-gray-300">Goal Scorers: {result.goal_scorers}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-neon-green">{result.final_score}</p>
                <p className="text-sm text-gray-400">{new Date(result.date).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))}
        {(!results || results.length === 0) && (
          <p className="text-gray-400 text-center">No results available</p>
        )}
      </div>
    </div>
  )
}
