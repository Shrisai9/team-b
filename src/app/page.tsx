import { supabase } from '@/lib/supabase'
import Image from 'next/image'

export default async function Home() {
  // Fetch latest completed match result
  const { data: latestResult } = await supabase
    .from('fixtures')
    .select('*')
    .eq('status', 'completed')
    .order('date', { ascending: false })
    .limit(1)
    .single()

  // Fetch next upcoming fixture
  const { data: nextFixture } = await supabase
    .from('fixtures')
    .select('*')
    .eq('status', 'upcoming')
    .order('date', { ascending: true })
    .limit(1)
    .single()

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-5xl font-bold gradient-text mb-6 animate-pulse-neon">Welcome to TEAM B Provisionals</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          The official website of TEAM B Provisionals football club. Stay updated with our latest matches, player stats, and more.
        </p>
      </section>

      {/* Team Photo Section */}
      <section className="flex justify-center mb-12">
        <div className="relative">
          <Image
            src="/images/team/full_team.jpg"
            alt="TEAM B Provisionals Full Team"
            width={800}
            height={600}
            className="rounded-lg shadow-2xl border border-neon-red/30 max-w-full h-auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent rounded-lg"></div>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-neon-green mb-6 text-glow">Latest Result</h2>
          {latestResult ? (
            <div className="space-y-4">
              <p className="text-lg font-semibold">TEAM B Provisionals vs {latestResult.opponent}</p>
              <p className="text-4xl font-bold gradient-text animate-pulse-neon">{latestResult.final_score}</p>
              <p className="text-sm text-gray-400">{new Date(latestResult.date).toLocaleDateString()}</p>
              {latestResult.goal_scorers && (
                <p className="text-sm mt-4 text-neon-green">Goal Scorers: {latestResult.goal_scorers}</p>
              )}
            </div>
          ) : (
            <p className="text-gray-400">No recent results available</p>
          )}
        </div>

        <div className="card p-8">
          <h2 className="text-2xl font-bold text-neon-green mb-6 text-glow">Next Fixture</h2>
          {nextFixture ? (
            <div className="space-y-4">
              <p className="text-lg font-semibold">TEAM B Provisionals vs {nextFixture.opponent}</p>
              <p className="text-xl text-neon-green font-bold">{nextFixture.location}</p>
              <p className="text-sm text-gray-400">{new Date(nextFixture.date).toLocaleDateString()}</p>
              {nextFixture.tournament && (
                <p className="text-sm mt-4 text-neon-green">Tournament: {nextFixture.tournament}</p>
              )}
              <div className="mt-6">
                <button className="btn-secondary">Set Reminder</button>
              </div>
            </div>
          ) : (
            <p className="text-gray-400">No upcoming fixtures</p>
          )}
        </div>
      </section>
    </div>
  )
}
