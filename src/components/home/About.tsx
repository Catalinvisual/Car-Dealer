import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Image Area */}
        <div className="lg:w-1/2 relative">
          <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-4/5 h-4/5 bg-primary/10 rounded-3xl -z-10 translate-x-6 -translate-y-6"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
              alt="Car Dealer and Client" 
              className="w-full h-full object-cover rounded-3xl shadow-xl z-10 relative"
            />
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 z-20">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                25<span className="text-sm">+</span>
              </div>
              <div>
                <p className="font-bold text-gray-900 leading-tight">Years of<br/>Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="lg:w-1/2">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-snug">
            Best Solution Provided <br className="hidden lg:block"/>
            Electric Vehicle
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
              <span className="font-medium text-gray-900">Affordable Price</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
              <span className="font-medium text-gray-900">Premium Quality</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
              <span className="font-medium text-gray-900">Support 24/7</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
              <span className="font-medium text-gray-900">Free Test Drive</span>
            </div>
          </div>

          <button className="bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-md font-bold transition-colors shadow-lg hover:shadow-xl">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}
