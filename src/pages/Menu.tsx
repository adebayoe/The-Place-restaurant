import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useApp } from '../App';

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

export default function MenuPage() {
  const { data } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = data?.menu.filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  ) || [];

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
          >
            Culinary Arts
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif text-white mb-10"
          >
            Our <span className="italic">Menu</span>
          </motion.h1>
          
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all border",
                  activeCategory === cat 
                    ? "bg-[#c5a368] border-[#c5a368] text-white shadow-xl shadow-[#c5a368]/20" 
                    : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col sm:flex-row gap-6 p-6 rounded-3xl hover:bg-white/[0.02] transition-colors border border-white/5"
              >
                <div className="w-full sm:w-32 h-32 shrink-0 rounded-2xl overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white">{item.name}</h3>
                    <span className="text-[#c5a368] font-bold text-lg">${item.price}</span>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{item.description}</p>
                  <div className="flex gap-2">
                    <span className="text-[10px] uppercase tracking-widest px-3 py-1 bg-white/5 text-white/40 rounded-full border border-white/5">{item.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-white/20 tracking-widest uppercase">
            No items found in this category.
          </div>
        )}
      </div>
    </div>
  );
}

// Helper for class names in this file since we are in src/pages
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
