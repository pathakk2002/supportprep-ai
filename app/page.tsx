export default function ITSupportInterviewDemo() {
  const cards = [
    {
      title: 'AI Mock Interview',
      desc: 'Practice real technical interviews with AI voice evaluation and confidence tracking.',
      icon: '🎤',
    },
    {
      title: 'Troubleshooting Simulator',
      desc: 'Solve real-world IT support problems like VPN issues, printer failures, and network errors.',
      icon: '🛠️',
    },
    {
      title: 'Live Ticket Practice',
      desc: 'Train using simulated support tickets just like real corporate helpdesk systems.',
      icon: '🎫',
    },
    {
      title: 'Skill Dashboard',
      desc: 'Track performance, interview scores, and troubleshooting accuracy in real-time.',
      icon: '📊',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl sticky top-0 z-50 bg-black/40">
        <div className="text-2xl font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          SupportPrep AI
        </div>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#" className="hover:text-cyan-400 transition">Features</a>
          <a href="#" className="hover:text-cyan-400 transition">Labs</a>
          <a href="#" className="hover:text-cyan-400 transition">Mock Interviews</a>
          <a href="#" className="hover:text-cyan-400 transition">Pricing</a>
        </div>

        <button className="px-5 py-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-105 transition shadow-2xl">
          Start Practice
        </button>
      </nav>

      {/* Hero */}
      <section className="relative px-8 md:px-20 pt-24 pb-24 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-6 animate-bounce">
            🚀 Next-Gen IT Interview Practice Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Master
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> IT Support </span>
            Interviews
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            Practice technical interviews, solve real troubleshooting scenarios, and train with AI-powered mock interviews built for Desktop Support, IT Support, and Remote Support Engineers.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition text-lg font-semibold shadow-2xl shadow-cyan-500/30">
              Start Free Practice
            </button>

            <button className="px-7 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition text-lg">
              Watch Demo
            </button>
          </div>

          <div className="flex gap-8 mt-10 text-gray-400">
            <div>
              <div className="text-3xl font-bold text-white">15K+</div>
              <div>Interview Questions</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-white">500+</div>
              <div>Real Scenarios</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-white">AI</div>
              <div>Interview Engine</div>
            </div>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full"></div>

          <div className="relative backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-2xl animate-[float_6s_ease-in-out_infinite]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold">Live Mock Interview</h3>
                <p className="text-gray-400 text-sm">Technical Round Simulation</p>
              </div>

              <div className="w-4 h-4 rounded-full bg-green-400 animate-ping"></div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-black/40 border border-cyan-500/20">
                <p className="text-cyan-300 text-sm mb-2">Question</p>
                <p className="text-white">
                  “User says internet is not working. What troubleshooting steps will you perform?”
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex justify-between mb-2 text-sm">
                  <span>Confidence Score</span>
                  <span>87%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">
                  <div className="text-3xl mb-2">🖥️</div>
                  <div className="font-semibold">Desktop Support</div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                  <div className="text-3xl mb-2">🌐</div>
                  <div className="font-semibold">Network Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 md:px-20 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Training Features
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Built for modern IT support professionals preparing for real-world technical interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:-translate-y-3 transition duration-500 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:to-purple-500/10 transition"></div>

              <div className="relative z-10">
                <div className="text-5xl mb-5 group-hover:scale-110 transition">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {card.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-20 pb-24">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-2xl p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,255,255,0.2),transparent_40%)]"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Ready to Crack
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> IT Interviews?</span>
            </h2>

            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-3xl mx-auto">
              Practice real support scenarios, improve troubleshooting skills, and become job-ready faster.
            </p>

            <button className="px-10 py-5 rounded-3xl text-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-500 hover:scale-105 transition shadow-2xl">
              Launch Demo Platform
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
