import { Settings, ShieldCheck, CreditCard, Rocket, MessageSquare, Car } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 md:w-1/2 leading-snug">
            We Provide Best Vehicles Solution <br /> & Awesome Services
          </h2>
          <p className="text-gray-500 md:w-1/3 mt-4 md:mt-0 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large Card (Span 2) */}
          <div className="lg:col-span-2 bg-[#6b7280] rounded-xl overflow-hidden relative text-white flex flex-col justify-center p-8 min-h-[250px] shadow-lg">
            <div className="relative z-10 lg:w-2/3">
              <h3 className="text-2xl font-bold mb-3">Are you looking for a car?<br /> We have it!</h3>
              <p className="text-sm mb-6 text-gray-200">
                Find the perfect vehicle that suits your needs and budget. We offer a wide range of options.
              </p>
              <button className="bg-primary hover:bg-primary-hover px-6 py-2.5 rounded-md text-sm font-bold transition-colors shadow-md">
                Read More
              </button>
            </div>
            {/* Background Image / Decoration */}
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-60 lg:opacity-100 mix-blend-multiply">
               <img 
                 src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800" 
                 alt="Sports Car" 
                 className="w-full h-full object-cover"
               />
            </div>
          </div>

          {/* Small Card 1 */}
          <div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow rounded-xl p-8 flex flex-col justify-center">
            <div className="w-12 h-12 bg-red-50 text-primary rounded-lg flex items-center justify-center mb-6">
              <Rocket className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Super Fast Delivery</h4>
            <p className="text-sm text-gray-500">
              We deliver your dream car straight to your doorstep in record time with utmost care.
            </p>
            <a href="#" className="text-primary font-semibold text-sm mt-4 hover:underline">Read More &rarr;</a>
          </div>

          {/* Small Card 2 */}
          <div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow rounded-xl p-8 flex flex-col justify-center">
            <div className="w-12 h-12 bg-red-50 text-primary rounded-lg flex items-center justify-center mb-6">
              <CreditCard className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Auto Loans</h4>
            <p className="text-sm text-gray-500">
              Flexible financing options to help you drive away in your new car with ease and confidence.
            </p>
            <a href="#" className="text-primary font-semibold text-sm mt-4 hover:underline">Read More &rarr;</a>
          </div>

          {/* Small Card 3 */}
          <div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow rounded-xl p-8 flex flex-col justify-center">
            <div className="w-12 h-12 bg-red-50 text-primary rounded-lg flex items-center justify-center mb-6">
              <Settings className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Trade-ins & Upgrades</h4>
            <p className="text-sm text-gray-500">
              Trade your old vehicle for a new model with our transparent and competitive valuation process.
            </p>
            <a href="#" className="text-primary font-semibold text-sm mt-4 hover:underline">Read More &rarr;</a>
          </div>

          {/* Small Card 4 */}
          <div className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow rounded-xl p-8 flex flex-col justify-center">
            <div className="w-12 h-12 bg-red-50 text-primary rounded-lg flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">Top Quality</h4>
            <p className="text-sm text-gray-500">
              Every car undergoes rigorous quality checks and comes with comprehensive warranty coverage.
            </p>
            <a href="#" className="text-primary font-semibold text-sm mt-4 hover:underline">Read More &rarr;</a>
          </div>

        </div>
      </div>
    </section>
  );
}
