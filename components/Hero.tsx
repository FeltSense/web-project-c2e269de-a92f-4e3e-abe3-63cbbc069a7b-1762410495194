export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
  {/* Animated Background Pattern */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0" style={{
      backgroundImage: `radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)`,
      backgroundSize: '48px 48px'
    }}></div>
  </div>

  {/* Gradient Orbs */}
  <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
  <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

  {/* Content Container */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      
      {/* Left Content */}
      <div className="text-center lg:text-left space-y-8 animate-fade-in">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 backdrop-blur-sm">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-blue-300 text-sm font-medium">AI-Powered Innovation</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
          <span className="text-white">Build the Future</span>
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 text-transparent bg-clip-text">
            with Intelligent AI
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
          Custom AI & ML solutions that transform your business operations. Join 500+ companies leveraging cutting-edge artificial intelligence.
        </p>

        {/* Feature List */}
        <div className="flex flex-col sm:flex-row gap-6 text-left justify-center lg:justify-start">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mt-1">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold">Enterprise-Grade</p>
              <p className="text-gray-400 text-sm">Scalable AI solutions</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mt-1">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold">Expert Team</p>
              <p className="text-gray-400 text-sm">AI engineers & data scientists</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
          <button className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300">
            Start Your AI Journey
            <svg className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          <button className="px-8 py-4 border-2 border-white/30 text-white text-lg font-semibold rounded-xl hover:bg-white hover:text-slate-900 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm">
            View Case Studies
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="flex items-center gap-8 justify-center lg:justify-start pt-8 flex-wrap">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-sm text-gray-400">Active Clients</div>
          </div>
          <div className="w-px h-12 bg-gray-700"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">98%</div>
            <div className="text-sm text-gray-400">Satisfaction Rate</div>
          </div>
          <div className="w-px h-12 bg-gray-700"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="text-sm text-gray-400">Expert Support</div>
          </div>
        </div>
      </div>

      {/* Right Visual */}
      <div className="relative lg:block hidden animate-fade-in" style={{ animationDelay: '0.2s' }}>
        {/* Floating Cards */}
        <div className="relative">
          {/* Main Card */}
          <div className="relative z-10 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">AI Model Training</h3>
                <p className="text-gray-400 text-sm">Real-time processing</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-300 text-sm">Accuracy Rate</span>
                <span className="text-green-400 font-semibold">99.2%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full" style={{ width: '99.2%' }}></div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-gray-300 text-sm">Processing Speed</span>
                <span className="text-cyan-400 font-semibold">2.4ms</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
          </div>

          {/* Floating Stat Card 1 */}
          <div className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-500/90 to-blue-600/90 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-white/20 animate-float">
            <div className="text-white text-2xl font-bold">10x</div>
            <div className="text-blue-100 text-xs">Faster Processing</div>
          </div>

          {/* Floating Stat Card 2 */}
          <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-purple-500/90 to-purple-600/90 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-white/20 animate-float" style={{ animationDelay: '1s' }}>
            <div className="text-white text-2xl font-bold">$2M+</div>
            <div className="text-purple-100 text-xs">Cost Savings</div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl"></div>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom Scroll Indicator */}
  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
    <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  </div>
</section>
  );
}