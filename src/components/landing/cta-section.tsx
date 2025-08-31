import type { CtaSectionProps } from '../../types/components'

export function CtaSection({ onGetStarted }: CtaSectionProps) {
  return (
    <section className="py-16 bg-base-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Start Your
              <span className="text-primary block">Fantasy Auction?</span>
            </h2>
            <p className="text-lg text-base-content/70 mb-6 max-w-xl mx-auto">
              Join thousands of fantasy sports fans already enjoying the most exciting way to build their dream teams.
            </p>
            <button 
              onClick={onGetStarted}
              className="btn btn-primary btn-lg"
            >
              Create Your First Room
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          {/* Room Preview */}
          <div className="bg-base-100 rounded-lg p-6 mb-8 border border-base-300">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">Quick Room Setup Preview</h3>
              <p className="text-base-content/60">See how easy it is to get started</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="space-y-4">
                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <span className="w-6 h-6 bg-primary text-primary-content rounded-full flex items-center justify-center text-sm mr-2">1</span>
                    Room Settings
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-base-content/60">Sport:</span>
                      <span className="badge badge-primary badge-sm">Football</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/60">Players:</span>
                      <span>8 friends</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/60">Budget:</span>
                      <span>$5,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/60">Tournament:</span>
                      <span>Premier League</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="space-y-4">
                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <span className="w-6 h-6 bg-accent text-accent-content rounded-full flex items-center justify-center text-sm mr-2">2</span>
                    Invite Friends
                  </h4>
                  <div className="space-y-2">
                    <div className="input input-bordered input-sm flex items-center gap-2">
                      <span className="text-xs text-base-content/60">Room Code:</span>
                      <code className="text-primary font-mono">SNAP4X9</code>
                      <button className="btn btn-ghost btn-xs">Copy</button>
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="avatar">
                          <div className="w-8 rounded-full bg-primary flex items-center justify-center text-xs text-primary-content">
                            {i}
                          </div>
                        </div>
                      ))}
                      <div className="avatar">
                        <div className="w-8 rounded-full bg-base-300 flex items-center justify-center text-xs">
                          +3
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="space-y-4">
                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-3 flex items-center">
                    <span className="w-6 h-6 bg-accent text-accent-content rounded-full flex items-center justify-center text-sm mr-2">3</span>
                    Start Auction
                  </h4>
                  <div className="space-y-2">
                    <button className="btn btn-accent btn-sm w-full">
                      Begin Live Auction
                    </button>
                    <div className="text-xs text-center text-base-content/60">
                      All players ready
                    </div>
                    <div className="flex justify-center space-x-1">
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-2 h-2 bg-success rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="text-center">
            <p className="text-base-content/60 mb-4">Trusted by fantasy sports enthusiasts worldwide</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-2xl">⚽</div>
              <div className="text-2xl">🏏</div>
              <div className="text-2xl">🏆</div>
              <div className="text-2xl">🎯</div>
              <div className="text-2xl">⚡</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
