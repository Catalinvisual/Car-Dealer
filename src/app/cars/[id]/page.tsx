import { cars } from "@/data/cars";
import { Star, CheckCircle2, ChevronLeft, Phone, Mail, Calendar, Fuel, Users, Settings2, Info } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const carId = parseInt(id);
  const car = cars.find((c) => c.id === carId);

  if (!car) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* breadcrumbs */}
      <section className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-4">
           <div className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link>
              <span className="text-gray-300">/</span>
              <Link href="/cars" className="text-gray-400 hover:text-primary transition-colors">Inventory</Link>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-bold">{car.name}</span>
           </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left: Gallery & Description */}
            <div className="lg:w-2/3">
               <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl mb-8 bg-gray-100 group">
                  <div className={`absolute top-6 left-6 ${car.badgeColor} text-white text-xs font-bold px-4 py-1.5 rounded-sm z-10 shadow-lg`}>
                    {car.badge}
                  </div>
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover"
                  />
                  {/* Gallery Overlays/Thumbnails could go here */}
               </div>

               <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Description</h2>
                    <p className="text-gray-500 leading-relaxed text-lg">
                      {car.description}
                    </p>
                  </div>

                  <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                     <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Info className="w-5 h-5 text-primary" />
                        Vehicle Features
                     </h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          "Adaptive Cruise Control", 
                          "Heated Front Seats", 
                          "Apple CarPlay / Android Auto", 
                          "Premium Sound System", 
                          "Navigation System",
                          "Sunroof / Moonroof",
                          "Backup Camera",
                          "Keyless Entry"
                        ].map((feature, i) => (
                          <div key={i} className="flex items-center gap-3">
                             <CheckCircle2 className="w-5 h-5 text-green-500" />
                             <span className="text-gray-700 font-medium">{feature}</span>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* Right: Specs & Contact */}
            <div className="lg:w-1/3">
               <div className="sticky top-24 space-y-8">
                  {/* Price Card */}
                  <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
                     <div className="mb-6 pb-6 border-b border-gray-100">
                        <h1 className="text-3xl font-black text-gray-900 mb-2">{car.name}</h1>
                        <div className="flex items-center gap-4">
                           <div className="flex text-yellow-400">
                              {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                           </div>
                           <span className="text-sm text-gray-400 font-bold">({car.reviews} Reviews)</span>
                        </div>
                     </div>
                     
                     <div className="mb-8">
                        <span className="text-xs uppercase font-black text-gray-400 tracking-widest block mb-1">Selling Price</span>
                        <div className="text-4xl font-black text-primary">{car.price}</div>
                     </div>

                     <div className="grid grid-cols-1 gap-4">
                        <button className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                           <Phone className="w-5 h-5" />
                           Call Seller
                        </button>
                        <button className="w-full bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                           <Mail className="w-5 h-5" />
                           Send Inquiry
                        </button>
                     </div>
                  </div>

                  {/* Specs Card */}
                  <div className="bg-gray-900 text-white rounded-3xl p-8 shadow-xl">
                     <h3 className="text-xl font-bold mb-6">Technical Specs</h3>
                     <div className="space-y-4">
                        {Object.entries(car.detailedSpecs).map(([key, value], i) => (
                           <div key={i} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0 capitalize">
                              <span className="text-gray-400 text-sm font-medium">{key}</span>
                              <span className="font-bold">{value}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  <Link href="/cars" className="flex items-center justify-center gap-2 text-gray-500 font-bold hover:text-primary transition-colors">
                     <ChevronLeft className="w-5 h-5" />
                     Back to Inventory
                  </Link>
               </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
