import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#12141d] relative overflow-hidden">
      {/* Background Pattern Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #e60000 1%, transparent 10%)', backgroundSize: '100px 100px' }}></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">What Our Client Says</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          {/* Prev Button */}
          <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-colors shrink-0">
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-2xl p-8 lg:p-12 text-center shadow-2xl relative w-full mx-4">
            <Quote className="w-12 h-12 text-primary/20 absolute top-8 left-8" />
            
            <div className="flex justify-center mb-6">
               <img 
                 src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" 
                 alt="Client" 
                 className="w-20 h-20 rounded-full border-4 border-red-50 object-cover shadow-sm"
               />
            </div>
            
            <div className="flex justify-center text-yellow-500 mb-6 gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-current" />
              ))}
            </div>
            
            <p className="text-gray-600 text-lg md:text-xl lg:text-2xl leading-relaxed mb-8 italic font-medium">
              "I highly recommend this car dealer! The service was outstanding, and they helped me find exactly the vehicle I was looking for at a fantastic price. It was a seamless and stress-free experience from start to finish."
            </p>
            
            <div>
              <h4 className="text-xl font-bold text-gray-900">David M.</h4>
              <p className="text-sm text-primary font-medium">Happy Client</p>
            </div>
          </div>

          {/* Next Button */}
          <button className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-colors shrink-0">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
