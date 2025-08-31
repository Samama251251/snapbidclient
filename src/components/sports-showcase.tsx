import { useState } from 'react';

export function SportsShowcase() {
  const [activeTab, setActiveTab] = useState<'football' | 'cricket'>('football');

  const footballTournaments = [
    { name: "FIFA World Cup", status: "Live", teams: 32, matches: 64 },
    { name: "UEFA Champions League", status: "Upcoming", teams: 32, matches: 125 },
    { name: "Premier League", status: "Active", teams: 20, matches: 380 },
    { name: "La Liga", status: "Active", teams: 20, matches: 380 }
  ];

  const cricketTournaments = [
    { name: "ICC Cricket World Cup", status: "Upcoming", teams: 10, matches: 48 },
    { name: "Indian Premier League", status: "Live", teams: 10, matches: 74 },
    { name: "Big Bash League", status: "Active", teams: 8, matches: 61 },
    { name: "The Hundred", status: "Upcoming", teams: 8, matches: 68 }
  ];

  const currentTournaments = activeTab === 'football' ? footballTournaments : cricketTournaments;

  return (
    <section className="py-20 bg-gradient-to-b from-base-200/50 to-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge badge-accent badge-lg mb-4">Supported Sports</div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Football & Cricket
            <span className="text-accent block">Auctions Available</span>
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            Choose from major tournaments and leagues. Build your dream team from the world's best players.
          </p>
        </div>

        {/* Sport Tabs */}
        <div className="tabs tabs-boxed justify-center mb-12 bg-base-200 p-1">
          <button 
            className={`tab tab-lg ${activeTab === 'football' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('football')}
          >
            ⚽ Football
          </button>
          <button 
            className={`tab tab-lg ${activeTab === 'cricket' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('cricket')}
          >
            🏏 Cricket
          </button>
        </div>

        {/* Tournament Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {currentTournaments.map((tournament, index) => (
            <div key={index} className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-base-300">
              <div className="card-body p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`badge ${
                    tournament.status === 'Live' ? 'badge-success' : 
                    tournament.status === 'Active' ? 'badge-primary' : 'badge-warning'
                  }`}>
                    {tournament.status}
                  </div>
                  <div className="text-2xl">
                    {activeTab === 'football' ? '⚽' : '🏏'}
                  </div>
                </div>
                
                <h3 className="card-title text-lg mb-3">
                  {tournament.name}
                </h3>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Teams:</span>
                    <span className="font-semibold">{tournament.teams}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/60">Matches:</span>
                    <span className="font-semibold">{tournament.matches}</span>
                  </div>
                </div>

                <div className="card-actions justify-end mt-4">
                  <button className="btn btn-primary btn-sm">
                    Create Auction
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Player Categories */}
        <div className="bg-base-100 rounded-2xl p-8 shadow-lg border border-base-300">
          <h3 className="text-2xl font-bold text-center mb-8">
            {activeTab === 'football' ? 'Football' : 'Cricket'} Player Categories
          </h3>
          
          {activeTab === 'football' ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🥅</span>
                </div>
                <h4 className="font-semibold">Goalkeepers</h4>
                <p className="text-sm text-base-content/60">1-3 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h4 className="font-semibold">Defenders</h4>
                <p className="text-sm text-base-content/60">3-5 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <h4 className="font-semibold">Midfielders</h4>
                <p className="text-sm text-base-content/60">3-5 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚽</span>
                </div>
                <h4 className="font-semibold">Forwards</h4>
                <p className="text-sm text-base-content/60">1-3 per team</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🏏</span>
                </div>
                <h4 className="font-semibold">Batsmen</h4>
                <p className="text-sm text-base-content/60">4-6 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🎯</span>
                </div>
                <h4 className="font-semibold">Bowlers</h4>
                <p className="text-sm text-base-content/60">4-6 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🥊</span>
                </div>
                <h4 className="font-semibold">All-Rounders</h4>
                <p className="text-sm text-base-content/60">2-4 per team</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🧤</span>
                </div>
                <h4 className="font-semibold">Wicket-Keepers</h4>
                <p className="text-sm text-base-content/60">1-2 per team</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
