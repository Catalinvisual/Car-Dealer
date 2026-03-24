import { CheckCircle2, Users, Trophy, Target } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Vehicles Sold", value: "10k+", icon: Trophy },
    { label: "Happy Clients", value: "9k+", icon: Users },
    { label: "Years Experience", value: "25+", icon: Target },
    { label: "Expert Workers", value: "150+", icon: CheckCircle2 },
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#1e1e24] py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
             src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=2000" 
             alt="Luxury Car Close Up" 
             className="w-full h-full object-cover"
           />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Our Agency</h1>
          <nav className="flex justify-center gap-2 text-sm font-medium">
            <a href="/" className="hover:text-primary transition-colors text-gray-400">Home</a>
            <span className="text-primary">/</span>
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
               <div className="relative aspect-square max-w-lg">
                  <div className="absolute top-0 right-0 w-4/5 h-4/5 bg-primary/10 rounded-3xl -z-10 translate-x-8 -translate-y-8"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000" 
                    alt="Our Showroom" 
                    className="w-full h-full object-cover rounded-3xl shadow-2xl"
                  />
                  <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 hidden md:block">
                     <p className="text-primary font-bold text-5xl mb-1">25+</p>
                     <p className="text-gray-900 font-bold uppercase tracking-widest text-xs">Years Of Success</p>
                  </div>
               </div>
            </div>
            
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
                We Are The World's <span className="text-primary">Largest</span> Car Dealer Marketplace
              </h2>
              <p className="text-gray-500 leading-relaxed text-lg">
                Over the past 25 years, we have built a reputation based on trust, quality, and exceptional customer service. Based in Emmeloord, Netherlands, we serve clients globally with a hand-picked selection of premium vehicles.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Whether you are looking for a brand new luxury sedan or a certified pre-owned SUV, our team of experts is here to guide you through every step of the process. We believe that buying a car should be as enjoyable as driving one.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {["Large Inventory", "Expert Inspection", "Fast Financing", "Global Shipping"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-primary/10 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-bold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-20 bg-[#12141d] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
             {stats.map((stat, i) => {
               const Icon = stat.icon;
               return (
                 <div key={i} className="space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto transition-transform hover:scale-110 duration-300">
                       <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-4xl font-bold mb-1">{stat.value}</h4>
                      <p className="text-gray-400 font-medium">{stat.label}</p>
                    </div>
                 </div>
               );
             })}
          </div>
        </div>
      </section>

      {/* Team Section Placeholder */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
             {[
               "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
               "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
               "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
               "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
             ].map((img, i) => (
               <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm group border border-gray-100 max-w-[240px] mx-auto w-full">
                  <div className="aspect-square overflow-hidden bg-gray-50">
                     <img 
                       src={img} 
                       alt="Team Member" 
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                     />
                  </div>
                  <div className="p-4 text-center">
                     <h4 className="text-base font-bold text-gray-900 truncate">
                       {["Marcus Chen", "Sarah Williams", "David Miller", "James Wilson"][i]}
                     </h4>
                     <p className="text-primary text-xs font-medium">
                       {["Director", "Sales Manager", "Senior Consultant", "Technical Head"][i]}
                     </p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
}
