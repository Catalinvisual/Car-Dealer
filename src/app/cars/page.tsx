import { Star, Settings2, Fuel, Users, Calendar, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { cars } from "@/data/cars";

export default function CarsPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#1e1e24] py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
             src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=2000" 
             alt="Cars Collection" 
             className="w-full h-full object-cover"
           />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Car Inventory</h1>
          <nav className="flex justify-center gap-2 text-sm font-medium">
            <a href="/" className="hover:text-primary transition-colors text-gray-400">Home</a>
            <span className="text-primary">/</span>
            <span>Inventory</span>
          </nav>
        </div>
      </section>

      {/* Inventory Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Filters (Visual Only) */}
            <aside className="lg:w-1/4 space-y-8">
               <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm sticky top-24">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-xl font-bold text-gray-900">Filters</h3>
                     <SlidersHorizontal className="w-5 h-5 text-primary" />
                  </div>
                  
                  {/* Search */}
                  <div className="mb-8 p-1 bg-gray-50 rounded-xl border border-gray-100 flex items-center px-3">
                     <Search className="w-4 h-4 text-gray-400 shrink-0" />
                     <input 
                       type="text" 
                       placeholder="Search cars..." 
                       className="w-full bg-transparent p-2 text-sm outline-none placeholder:text-gray-400"
                     />
                  </div>

                  {/* Filter Categories */}
                  <div className="space-y-6">
                     <div>
                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Vehicle Type</h4>
                        <div className="space-y-3">
                           {["Sedan", "SUV", "Coupe", "Convertible", "Pickup"].map((type, i) => (
                             <label key={i} className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 accent-primary rounded cursor-pointer" />
                                <span className="text-sm text-gray-600 group-hover:text-primary transition-colors">{type}</span>
                             </label>
                           ))}
                        </div>
                     </div>

                     <div className="pt-6 border-t border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Brands</h4>
                        <div className="space-y-3">
                           {["Audi", "Porsche", "BMW", "Mercedes", "Tesla"].map((brand, i) => (
                             <label key={i} className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 accent-primary rounded cursor-pointer" />
                                <span className="text-sm text-gray-600 group-hover:text-primary transition-colors">{brand}</span>
                             </label>
                           ))}
                        </div>
                     </div>

                     <div className="pt-6 border-t border-gray-100">
                        <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold transition-all shadow-md">
                           Apply Filter
                        </button>
                        <button className="w-full text-gray-400 py-3 text-sm font-medium hover:text-gray-900 transition-colors mt-2">
                           Reset Default
                        </button>
                     </div>
                  </div>
               </div>
            </aside>

            {/* Car List */}
            <div className="lg:w-3/4">
               <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                  <p className="text-gray-500 font-medium">Showing <span className="text-gray-900 font-bold">{cars.length}</span> results available</p>
                  <div className="flex items-center gap-4">
                     <span className="text-sm text-gray-400">Sort By:</span>
                     <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary outline-none">
                        <option>Newest First</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                     </select>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {cars.map((car) => (
                    <div key={car.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                      {/* Image Container */}
                      <div className="relative aspect-[16/10] bg-gray-100 p-6 overflow-hidden">
                        <div className={`absolute top-4 left-4 ${car.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-sm z-10 shadow-sm`}>
                          {car.badge}
                        </div>
                        <img 
                          src={car.image} 
                          alt={car.name} 
                          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 truncate group-hover:text-primary transition-colors cursor-pointer" title={car.name}>{car.name}</h3>
                        
                        {/* Reviews */}
                        <div className="flex items-center gap-2 mb-6">
                          <div className="flex text-yellow-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className="w-4 h-4 fill-current" />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500 font-medium">({car.reviews} Reviews)</span>
                        </div>

                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-8 pb-8 border-b border-gray-100">
                          {car.specs.map((spec, i) => {
                            const Icon = spec.icon;
                            return (
                              <div key={i} className="flex items-center gap-2.5 text-gray-600 text-sm font-medium">
                                <Icon className="w-4 h-4 text-primary opacity-80" />
                                <span>{spec.text}</span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Footer / Price */}
                        <div className="flex items-center justify-between">
                          <div>
                             <span className="block text-xs uppercase text-gray-400 font-bold tracking-widest mb-1">Starting At</span>
                             <span className="text-2xl font-black text-primary">{car.price}</span>
                          </div>
                          <Link href={`/cars/${car.id}`} className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md">
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
               </div>

               {/* Pagination Placeholder */}
               <div className="flex justify-center mt-16 gap-3">
                  <button className="w-12 h-12 rounded-xl bg-primary text-white font-bold shadow-lg">1</button>
                  {[2, 3].map(p => (
                    <button key={p} className="w-12 h-12 rounded-xl bg-white border border-gray-100 text-gray-600 font-bold hover:bg-gray-50 transition-colors">{p}</button>
                  ))}
                  <button className="px-6 h-12 rounded-xl bg-white border border-gray-100 text-gray-600 font-bold hover:bg-gray-50 transition-colors">Next &rarr;</button>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
