import { Star, Settings2, Fuel, Users, Calendar } from "lucide-react";
import Link from "next/link";
import { cars } from "@/data/cars";

export default function FeaturedCars() {
  const featuredCars = cars.slice(0, 3);

  return (
    <section id="cars" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Featured Car</h2>
            <p className="text-gray-500 max-w-xl text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-md font-bold transition-colors mt-6 md:mt-0 text-sm">
            View All Cars
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <div key={car.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              {/* Image Container */}
              <div className="relative aspect-[4/3] bg-gray-100 p-6 overflow-hidden">
                <div className={`absolute top-4 left-4 ${car.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-sm z-10`}>
                  {car.badge}
                </div>
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-full h-full object-cover rounded-md group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content text */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 truncate" title={car.name}>{car.name}</h3>
                
                {/* Reviews */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({car.reviews} Reviews)</span>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
                  {car.specs.map((spec, i) => {
                    const Icon = spec.icon;
                    return (
                      <div key={i} className="flex items-center gap-2 text-gray-500 text-sm">
                        <Icon className="w-4 h-4 text-primary opacity-80" />
                        <span>{spec.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Footer / Price */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{car.price}</span>
                  <Link href={`/cars/${car.id}`} className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-5 py-2 rounded-md font-semibold text-sm transition-colors text-center">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
