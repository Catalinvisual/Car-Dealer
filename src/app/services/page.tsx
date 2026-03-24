import { Settings, ShieldCheck, CreditCard, Rocket, MessageSquare, Car, Key, Wrench } from "lucide-react";

export default function ServicesPage() {
  const allServices = [
    {
      icon: Rocket,
      title: "Super Fast Delivery",
      desc: "We deliver your dream car straight to your doorstep in record time with utmost care and protective transport.",
    },
    {
      icon: CreditCard,
      title: "Auto Loans",
      desc: "Flexible financing options with low interest rates to help you drive away in your new car with ease and confidence.",
    },
    {
      icon: Settings,
      title: "Trade-ins & Upgrades",
      desc: "Trade your old vehicle for a new model with our transparent and competitive valuation process. Get the best market value.",
    },
    {
      icon: ShieldCheck,
      title: "Top Quality Inspection",
      desc: "Every car undergoes a rigorous 150-point quality check and comes with comprehensive warranty coverage for your peace of mind.",
    },
    {
      icon: Wrench,
      title: "Maintenance & Service",
      desc: "Keep your vehicle running like new with our expert maintenance services, from oil changes to complex engine diagnostics.",
    },
    {
      icon: MessageSquare,
      title: "Expert Consultation",
      desc: "Our automotive experts are available 24/7 to provide personalized advice on choosing the perfect vehicle for your lifestyle.",
    },
    {
      icon: Key,
      title: "Rent A Car",
      desc: "Short-term or long-term luxury car rentals for business or pleasure. Experience the best the automotive world has to offer.",
    },
    {
      icon: Car,
      title: "Custom Orders",
      desc: "Looking for a specific configuration or rare model? We can source and customize any vehicle to meet your exact specifications.",
    }
  ];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#1e1e24] py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
             src="https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=2000" 
             alt="Car Service Concept" 
             className="w-full h-full object-cover"
           />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <nav className="flex justify-center gap-2 text-sm font-medium">
            <a href="/" className="hover:text-primary transition-colors text-gray-400">Home</a>
            <span className="text-primary">/</span>
            <span>Services</span>
          </nav>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">World Class Services For Your Dream Car</h2>
             <p className="text-gray-500 text-lg leading-relaxed">
               We offer a comprehensive suite of automotive services designed to make your journey from browsing to owning seamless and enjoyable.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {allServices.map((service, i) => {
               const Icon = service.icon;
               return (
                 <div key={i} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                    <div className="w-14 h-14 bg-red-50 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-inner">
                       <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <a href="/contact" className="text-primary font-bold text-sm inline-flex items-center gap-2 group/link">
                      Learn More 
                      <span className="group-hover/link:translate-x-1 transition-transform">&rarr;</span>
                    </a>
                 </div>
               );
             })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
         <div className="container mx-auto px-4">
            <div className="bg-[#1e1e24] rounded-3xl p-12 lg:p-20 relative overflow-hidden text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
               <div className="relative z-10 lg:w-2/3">
                  <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 leading-tight">Ready To Experience <br/> Our Premium Services?</h2>
                  <p className="text-gray-400 text-lg mb-8">
                     Join thousands of happy customers who found their perfect vehicle with us. Get in touch today for a personalized consultation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                     <a href="/contact" className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl">
                        Schedule An Appointment
                     </a>
                     <a href="/cars" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all underline decoration-primary underline-offset-8">
                        View Our Inventory
                     </a>
                  </div>
               </div>
               <div className="lg:w-1/3 relative hidden lg:block">
                  <Car className="w-64 h-64 text-white opacity-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-12" />
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
