export function FeaturesSection() {
  const features = [
    {
      icon: "🏠",
      title: "Private Auction Rooms",
      description: "Create exclusive rooms for your friends. Set custom rules, budgets, and tournament selections.",
      highlight: "2-12 Players"
    },
    {
      icon: "⚡",
      title: "Real-Time Bidding",
      description: "Experience the thrill of live auctions with instant bid updates and countdown timers.",
      highlight: "Live Updates"
    },
    {
      icon: "🤖",
      title: "Smart Auto-Bidding",
      description: "Set maximum bids for your favorite players and let the system bid for you automatically.",
      highlight: "Never Miss Out"
    },
    {
      icon: "💰",
      title: "Flexible Budgets",
      description: "Choose from various budget ranges to match your group's preference and competition level.",
      highlight: "$1K - $10K"
    },
    {
      icon: "🎯",
      title: "Strategic Team Building",
      description: "Build balanced teams with position requirements and salary cap constraints.",
      highlight: "Position Limits"
    },
    {
      icon: "📊",
      title: "Live Match Tracking",
      description: "Track your players' performance in real matches and see live point updates.",
      highlight: "Real Stats"
    }
  ];

  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <div className="badge badge-primary badge-lg mb-4">Core Features</div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for Epic 
            <span className="text-primary block">Fantasy Auctions</span>
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            From room creation to live bidding, we've built every feature to make your fantasy sports experience unforgettable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="card bg-base-200/50 hover:bg-base-200 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="card-body p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div className="badge badge-primary badge-outline badge-sm">
                    {feature.highlight}
                  </div>
                </div>
                
                <h3 className="card-title text-lg mb-3 text-base-content">
                  {feature.title}
                </h3>
                
                <p className="text-base-content/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How It Works</h3>
            <p className="text-base-content/70">Get started in just three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-content text-2xl font-bold">
                1
              </div>
              <h4 className="text-xl font-semibold mb-2">Create Room</h4>
              <p className="text-base-content/70">Set up your auction with custom rules and invite your friends</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-content text-2xl font-bold">
                2
              </div>
              <h4 className="text-xl font-semibold mb-2">Live Auction</h4>
              <p className="text-base-content/70">Bid on players in real-time with your friends watching</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-content text-2xl font-bold">
                3
              </div>
              <h4 className="text-xl font-semibold mb-2">Compete</h4>
              <p className="text-base-content/70">Watch matches and track your team's performance live</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
