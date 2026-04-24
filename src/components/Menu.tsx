import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';

const filters = ["All", "Beef", "Seafood", "Lamb", "Sides"];

const menuItems = [
  { id: 1, category: "Beef", name: "Signature Smokehouse Brisket", desc: "14-hour smoked Black Angus brisket with house rub.", price: "85", isLoved: true, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 2, category: "Lamb", name: "Charred Lamb Rack", desc: "NZ lamb rack, herb crusted, smoked to medium rare.", price: "95", isLoved: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 3, category: "Seafood", name: "Tiger Prawns Thermidor", desc: "Grilled giant tiger prawns with smoky cheese crust.", price: "75", isLoved: false, image: "https://images.unsplash.com/photo-1625937712144-ddfaaef1ddb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 4, category: "Beef", name: "Tomahawk Ribeye", desc: "1.2kg grain-fed tomahawk, reverse seared on wood-fire.", price: "320", isLoved: true, image: "https://images.unsplash.com/photo-1594046243098-0fceea9d451e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 5, category: "Sides", name: "Truffle Mac & Cheese", desc: "Four-cheese blend, smoked gouda, truffle oil.", price: "35", isLoved: false, image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
  { id: 6, category: "Seafood", name: "Cedar Plank Salmon", desc: "Norwegian salmon smoked on cedar wood with maple glaze.", price: "68", isLoved: false, image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
];

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = menuItems.filter(item => 
    activeFilter === "All" ? true : item.category === activeFilter
  );

  return (
    <section id="menu" className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark-2">From the Grill</h2>
            <Flame className="w-8 h-8 text-brand" />
          </div>
          <div className="w-24 h-1 bg-brand rounded-full"></div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-colors ${
                activeFilter === filter 
                  ? "bg-dark-2 text-white" 
                  : "bg-white text-dark-2 hover:bg-gray-100 shadow-sm"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Placeholder */}
                <div className="aspect-square bg-orange-100 overflow-hidden relative">
                  {item.isLoved && (
                    <div className="absolute top-4 left-4 z-10 bg-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Most Loved
                    </div>
                  )}
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Card Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-xl text-dark-2 pr-4">{item.name}</h3>
                    <span className="font-display font-bold text-brand whitespace-nowrap">RM {item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
