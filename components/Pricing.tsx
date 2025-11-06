export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-20 px-4">
  {/* Header Section */}
  <div className="text-center mb-16">
    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
      Simple, Transparent Pricing
    </h1>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Everything you need to transform your business with cutting-edge AI solutions. One price. No hidden fees.
    </p>
  </div>

  {/* Pricing Card */}
  <div className="max-w-md mx-auto">
    <div className="border-2 border-blue-600 rounded-2xl bg-white shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Complete AI Solution</h2>
        <p className="text-blue-100">Everything included</p>
      </div>

      {/* Card Body */}
      <div className="px-8 py-10">
        {/* Price */}
        <div className="mb-8">
          <div className="text-5xl font-bold text-gray-900">$29</div>
          <p className="text-gray-600 mt-2 text-lg">One-time payment</p>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-10">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">Custom AI & ML Development tailored to your business needs</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">Proven track record with enterprise clients and startups</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">Expert team of AI engineers, data scientists, and strategists</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">End-to-end service from strategy to deployment and maintenance</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">Cutting-edge technology stack (TensorFlow, PyTorch, OpenAI, etc.)</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-blue-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">Transparent process with measurable ROI</span>
          </div>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=c2e269de-a92f-4e3e-abe3-63cbbc069a7b'}
          className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          Get Your Website - $29
        </button>

        {/* Trust Badge */}
        <p className="text-center text-gray-500 text-sm mt-6">
          🔒 Secure payment • Instant access • 30-day guarantee
        </p>
      </div>
    </div>
  </div>

  {/* Bottom CTA */}
  <div className="text-center mt-16">
    <p className="text-gray-600 text-lg">
      Ready to revolutionize your business with AI?
    </p>
    <p className="text-gray-500 mt-2">
      Join hundreds of companies transforming with Imaginary Space
    </p>
  </div>
</div>
  );
}