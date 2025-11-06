export default function Testimonials() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-is-quantum-blue/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-is-neural-purple/20 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-is-quantum-blue/10 rounded-full mb-6">
        <span className="text-2xl">💬</span>
        <span className="text-sm font-semibold text-is-quantum-blue uppercase tracking-wider">
          Client Success Stories
        </span>
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
        Trusted by Industry Leaders
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        See how we've helped businesses transform their operations and achieve remarkable results
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {/* Testimonial 1 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-quantum-blue/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "Their automation solution reduced our manual data entry by 87% and cut processing time from 4 hours to just 20 minutes. The ROI was evident within the first month."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2019/11/03/05/11/woman-4599005_1280.jpg"
            alt="Sarah Chen"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-quantum-blue/20"
          />
          <div>
            <div className="font-bold text-gray-900">Sarah Chen</div>
            <div className="text-sm text-gray-600">Operations Director</div>
            <div className="text-sm text-is-quantum-blue font-medium">TechFlow Solutions</div>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-neural-purple/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "We saw a 156% increase in customer engagement after implementing their AI-powered recommendation system. Our conversion rate jumped from 2.3% to 5.8% in just three months."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2021/06/11/12/26/woman-6328478_1280.jpg"
            alt="Marcus Rodriguez"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-neural-purple/20"
          />
          <div>
            <div className="font-bold text-gray-900">Marcus Rodriguez</div>
            <div className="text-sm text-gray-600">VP of Digital Strategy</div>
            <div className="text-sm text-is-neural-purple font-medium">Nexus Retail Group</div>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-plasma-pink/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "The custom dashboard they built gives us real-time insights across 12 departments. We identified $2.4M in cost savings within the first quarter and improved decision-making speed by 60%."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2020/09/18/19/27/laptop-5582775_1280.jpg"
            alt="Jennifer Park"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-plasma-pink/20"
          />
          <div>
            <div className="font-bold text-gray-900">Jennifer Park</div>
            <div className="text-sm text-gray-600">Chief Financial Officer</div>
            <div className="text-sm text-is-plasma-pink font-medium">Horizon Analytics</div>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-quantum-blue/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "Their mobile app transformed our field operations. Technicians now complete 23% more service calls per day, and customer satisfaction scores increased from 4.1 to 4.8 stars."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2021/01/04/10/37/icon-5887126_1280.png"
            alt="David Thompson"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-quantum-blue/20"
          />
          <div>
            <div className="font-bold text-gray-900">David Thompson</div>
            <div className="text-sm text-gray-600">Service Operations Manager</div>
            <div className="text-sm text-is-quantum-blue font-medium">ProServe Industries</div>
          </div>
        </div>
      </div>

      {/* Testimonial 5 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-neural-purple/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "We migrated 15 years of legacy data to their cloud platform with zero downtime. System performance improved 10x, and our IT maintenance costs dropped by 45% annually."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2022/05/21/14/51/man-7211828_1280.jpg"
            alt="Rachel Foster"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-neural-purple/20"
          />
          <div>
            <div className="font-bold text-gray-900">Rachel Foster</div>
            <div className="text-sm text-gray-600">IT Infrastructure Lead</div>
            <div className="text-sm text-is-neural-purple font-medium">GlobalTech Systems</div>
          </div>
        </div>
      </div>

      {/* Testimonial 6 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:border-is-plasma-pink/30 transition-all duration-300 hover:-translate-y-1">
        <div className="flex items-center gap-1 mb-6">
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
          <span className="text-2xl">⭐</span>
        </div>
        
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
          "The predictive analytics model they developed helped us reduce inventory waste by 34% and optimize our supply chain. We're now saving $180K monthly while improving product availability."
        </blockquote>
        
        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <img 
            src="https://cdn.pixabay.com/photo/2024/02/09/11/15/ai-generated-8562835_1280.jpg"
            alt="Michael Zhang"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-is-plasma-pink/20"
          />
          <div>
            <div className="font-bold text-gray-900">Michael Zhang</div>
            <div className="text-sm text-gray-600">Supply Chain Director</div>
            <div className="text-sm text-is-plasma-pink font-medium">Velocity Logistics</div>
          </div>
        </div>
      </div>
    </div>

    {/* Stats Bar */}
    <div className="bg-gradient-to-r from-is-neural-purple to-is-quantum-blue rounded-2xl p-8 md:p-12 text-white">
      <div className="grid md:grid-cols-4 gap-8 text-center">
        <div>
          <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
          <div className="text-blue-100 text-sm uppercase tracking-wider">Projects Delivered</div>
        </div>
        <div>
          <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
          <div className="text-blue-100 text-sm uppercase tracking-wider">Client Satisfaction</div>
        </div>
        <div>
          <div className="text-4xl md:text-5xl font-bold mb-2">$50M+</div>
          <div className="text-blue-100 text-sm uppercase tracking-wider">Client ROI Generated</div>
        </div>
        <div>
          <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
          <div className="text-blue-100 text-sm uppercase tracking-wider">Support Available</div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}