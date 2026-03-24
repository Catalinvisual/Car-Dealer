export default function Hero() {
  return (
    <section className="relative bg-[#1e1e24] pt-20 pb-40 overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden flex justify-center pointer-events-none opacity-5">
        <span className="text-[20rem] font-black text-white whitespace-nowrap leading-none">
          DEALER
        </span>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center mt-12">
        {/* Text Content */}
        <div className="text-white lg:w-1/2 space-y-8">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Discover The Ease Of <br />
            <span className="text-primary">Getting Your Dream</span> <br />
            Car With Quality
          </h1>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <p className="text-2xl font-bold text-primary">900+</p>
              <p className="text-sm text-gray-400">Happy Clients</p>
            </div>
            <div className="w-px h-10 bg-gray-700"></div>
            <div>
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-gray-400">Vehicles In Stock</p>
            </div>
            <div className="w-px h-10 bg-gray-700"></div>
            <div>
              <p className="text-2xl font-bold text-primary">30+</p>
              <p className="text-sm text-gray-400">Awards Winning</p>
            </div>
          </div>
        </div>

        {/* Car Image Placeholder */}
        <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
          <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-[500px]">
            {/* We use a high quality car from unsplash as a placeholder for the hero car */}
            <img 
              src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=1000" 
              alt="Hero Car" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl skew-x-[-5deg] transform border-4 border-gray-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
