"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function QuickSearch() {
  const router = useRouter();
  const [filters, setFilters] = useState({
    make: "All Makes",
    model: "All Models",
    year: "All Years",
    type: "All Types",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we'd append query params here. For now, we'll navigate to /cars
    router.push("/cars");
  };

  return (
    <div className="container mx-auto px-4 relative z-20 -mt-24 mb-20">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-5xl mx-auto border border-gray-100">
        <h3 className="text-xl font-bold mb-6 text-gray-900 border-b pb-4">Quick Vehicle Search</h3>
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase">Select Make</label>
            <select 
              value={filters.make}
              onChange={(e) => setFilters({...filters, make: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-md py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none transition-all cursor-pointer"
            >
              <option>All Makes</option>
              <option>BMW</option>
              <option>Audi</option>
              <option>Mercedes</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase">Select Model</label>
            <select 
              value={filters.model}
              onChange={(e) => setFilters({...filters, model: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-md py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none transition-all cursor-pointer"
            >
              <option>All Models</option>
              <option>Model S</option>
              <option>M3</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase">Select Year</label>
            <select 
              value={filters.year}
              onChange={(e) => setFilters({...filters, year: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-md py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none transition-all cursor-pointer"
            >
              <option>All Years</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase">Select Type</label>
            <select 
              value={filters.type}
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-md py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none transition-all cursor-pointer"
            >
              <option>All Types</option>
              <option>Convertible</option>
              <option>SUV</option>
              <option>Sedan</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary-hover text-white rounded-md py-3 px-4 font-bold flex items-center justify-center gap-2 transition-colors shadow-md hover:shadow-lg h-[46px]"
          >
            <Search className="w-5 h-5" />
            Search Vehicle
          </button>
        </form>
      </div>
    </div>
  );
}
