import { Settings2, Fuel, Users, Calendar } from "lucide-react";

export const cars = [
  {
    id: 1,
    badge: "SALE",
    badgeColor: "bg-primary",
    name: "Audi A4 2.0 TFSI 2021",
    reviews: 25,
    price: "€45,000",
    image: "/images/audi.avif",
    description: "The Audi A4 is a line of compact executive cars produced since late 1994 by the German car manufacturer Audi, a subsidiary of the Volkswagen Group. The A4 has been built in five generations and is based on the Volkswagen Group B platform.",
    specs: [
      { icon: Settings2, text: "Auto" },
      { icon: Fuel, text: "Petrol" },
      { icon: Users, text: "5 Seats" },
      { icon: Calendar, text: "2021" }
    ],
    detailedSpecs: {
      engine: "2.0L 4-cylinder",
      transmission: "7-speed automatic",
      power: "201 hp",
      mileage: "12,500 km",
      color: "Ibis White"
    }
  },
  {
    id: 2,
    badge: "NEW",
    badgeColor: "bg-green-500",
    name: "Porsche 911 Carrera",
    reviews: 42,
    price: "€120,000",
    image: "/images/porche.jpg",
    description: "The Porsche 911 is a two-door, 2+2 high-performance rear-engined sports car introduced in September 1963. It has a rear-mounted flat-six engine and all-round independent suspension.",
    specs: [
      { icon: Settings2, text: "Auto" },
      { icon: Fuel, text: "Petrol" },
      { icon: Users, text: "2 Seats" },
      { icon: Calendar, text: "2023" }
    ],
    detailedSpecs: {
      engine: "3.0L 6-cylinder",
      transmission: "8-speed PDK",
      power: "379 hp",
      mileage: "50 km",
      color: "Guards Red"
    }
  },
  {
    id: 3,
    badge: "SALE",
    badgeColor: "bg-primary",
    name: "BMW M4 Coupe",
    reviews: 18,
    price: "€75,000",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
    description: "The BMW M4 is a high-performance version of the BMW 4 Series compact executive car developed by BMW's in-house motorsport division, BMW M GmbH.",
    specs: [
      { icon: Settings2, text: "Auto" },
      { icon: Fuel, text: "Petrol" },
      { icon: Users, text: "4 Seats" },
      { icon: Calendar, text: "2022" }
    ],
    detailedSpecs: {
      engine: "3.0L 6-cylinder",
      transmission: "6-speed manual",
      power: "473 hp",
      mileage: "5,200 km",
      color: "Black Sapphire"
    }
  },
  {
    id: 4,
    badge: "NEW",
    badgeColor: "bg-green-500",
    name: "Mercedes-Benz G-Class",
    reviews: 64,
    price: "€150,000",
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
    description: "The Mercedes-Benz G-Class, sometimes colloquially called the G-Wagen, is a mid-size four-wheel drive luxury SUV manufactured by Magna Steyr in Austria and sold by Mercedes-Benz.",
    specs: [
      { icon: Settings2, text: "Auto" },
      { icon: Fuel, text: "Diesel" },
      { icon: Users, text: "5 Seats" },
      { icon: Calendar, text: "2024" }
    ],
    detailedSpecs: {
      engine: "4.0L V8",
      transmission: "9-speed automatic",
      power: "577 hp",
      mileage: "100 km",
      color: "Obsidian Black"
    }
  },
  {
    id: 5,
    badge: "SALE",
    badgeColor: "bg-primary",
    name: "Tesla Model S Plaid",
    reviews: 110,
    price: "€89,000",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    description: "The Tesla Model S is an all-electric five-door liftback sedan produced by Tesla, Inc. and was introduced on June 22, 2012. The Plaid version is the highest performance version available.",
    specs: [
      { icon: Settings2, text: "Electric" },
      { icon: Fuel, text: "Electric" },
      { icon: Users, text: "5 Seats" },
      { icon: Calendar, text: "2023" }
    ],
    detailedSpecs: {
      engine: "Tri-motor All-Wheel Drive",
      transmission: "1-speed automatic",
      power: "1,020 hp",
      mileage: "2,000 km",
      color: "Midnight Silver"
    }
  },
  {
    id: 6,
    badge: "USED",
    badgeColor: "bg-gray-500",
    name: "Range Rover Sport",
    reviews: 35,
    price: "€68,000",
    image: "/images/rangerover.webp",
    description: "The Range Rover Sport is a British luxury mid-size SUV made by Land Rover. The first generation (codename L320) went into production in 2005, and was superseded by the second generation (codename L494) in 2013.",
    specs: [
      { icon: Settings2, text: "Auto" },
      { icon: Fuel, text: "Diesel" },
      { icon: Users, text: "5 Seats" },
      { icon: Calendar, text: "2020" }
    ],
    detailedSpecs: {
      engine: "3.0L 6-cylinder",
      transmission: "8-speed automatic",
      power: "355 hp",
      mileage: "45,000 km",
      color: "Santorini Black"
    }
  }
];
