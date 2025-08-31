interface HeroSectionProps {
  onCreateRoom: () => void;
}

export function HeroSection({ onCreateRoom }: HeroSectionProps) {
  return (
    <section className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-primary/5 pt-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="badge badge-primary badge-lg">
                Live Fantasy Auctions
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Build Your Dream Team Through 
                <span className="text-primary block mt-2">Live Auctions</span>
              </h1>
              <p className="text-xl text-base-content/70 max-w-lg">
                Create private rooms, invite friends, and bid on your favorite football and cricket players in real-time auctions. Experience the thrill of fantasy sports like never before.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onCreateRoom}
                className="btn btn-primary btn-lg"
              >
                Create Auction Room
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="btn btn-outline btn-lg">
                Watch Demo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-base-300">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-base-content/60">Active Rooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-base-content/60">Players Traded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-base-content/60">Live Auctions</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            {/* Auction Interface Mockup */}
            <div className="relative z-10 bg-base-100 rounded-2xl shadow-2xl p-6 border border-base-300">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-error rounded-full"></div>
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                </div>
                <div className="badge badge-success">LIVE</div>
              </div>

              {/* Player Card */}
              <div className="card bg-gradient-to-r from-primary/10 to-accent/10 mb-4">
                <div className="card-body p-4">
                  <div className="flex items-center space-x-4">
                    <div className="avatar">
                      <div className="w-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-2xl">⚽</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">Lionel Messi</h3>
                      <p className="text-base-content/60">Forward • PSG</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bidding Interface */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-base-content/60">Current Bid</span>
                  <span className="text-2xl font-bold text-primary">$2,500</span>
                </div>
                
                <div className="flex space-x-2">
                  <button className="btn btn-outline btn-sm flex-1">$2,600</button>
                  <button className="btn btn-outline btn-sm flex-1">$2,700</button>
                  <button className="btn btn-primary btn-sm flex-1">$2,800</button>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-base-content/60">Time Left</span>
                  <div className="countdown">
                    <span style={{"--value": 15} as React.CSSProperties} className="text-primary font-mono"></span>s
                  </div>
                </div>

                <div className="progress progress-primary w-full" style={{ "--value": 75 } as React.CSSProperties}></div>
              </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
