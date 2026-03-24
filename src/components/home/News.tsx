import { Calendar, User } from "lucide-react";

export default function News() {
  const articles = [
    {
      id: 1,
      title: "The Best SUV Cars For The Family",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
      admin: "Admin",
      date: "Jan 12, 2026",
    },
    {
      id: 2,
      title: "Top 10 Fastest Cars In The World",
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800",
      admin: "Admin",
      date: "Jan 10, 2026",
    },
    {
      id: 3,
      title: "Why You Should Buy Electric Car?",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
      admin: "Admin",
      date: "Jan 08, 2026",
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Recent News & Articles</h2>
            <p className="text-gray-500 max-w-xl text-sm">
              Stay updated with our latest news and insightful articles about the car industry, buying guides, and maintenance tips.
            </p>
          </div>
          <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-md font-bold transition-colors mt-6 md:mt-0 shadow-md text-sm">
            Read More Blogs
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 hover:text-primary transition-colors cursor-pointer leading-snug">
                  {article.title}
                </h3>
                
                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    <span>{article.admin}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
