import { motion } from 'motion/react';
import { useApp } from '../App';
import { ArrowRight, Star, Clock, Utensils, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

export default function Home() {
  const { data } = useApp();
  if (!data) return null;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
          >
            A Culinary Sanctuary
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight tracking-tight"
          >
            Where Taste Meets <span className="italic">Elegance</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-white/60 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Experience extraordinary flavors crafted with passion and precision in an atmosphere of pure luxury.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/reservations" className="bg-[#c5a368] text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-[#b08e56] transition-all hover:scale-105">
              Book a Table
            </Link>
            <Link to="/menu" className="text-white border border-white/20 px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
              Explore Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 {...fadeIn} className="text-4xl md:text-6xl font-serif text-white mb-6">Chef's Recommendations</motion.h2>
            <motion.div {...fadeIn} className="w-24 h-px bg-[#c5a368] mx-auto"></motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {data.menu.slice(0, 3).map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                    <span className="text-[#c5a368] font-bold">${item.price}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-[#c5a368] transition-colors">{item.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <Link to="/menu" className="inline-flex items-center text-[#c5a368] uppercase tracking-[0.3em] text-xs font-bold hover:gap-4 transition-all">
              View Full Menu <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop" 
                  alt="Inside The Place" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-[#c5a368] p-10 rounded-3xl hidden md:block">
                <Utensils size={48} className="text-white" />
              </div>
            </motion.div>
            
            <div>
              <motion.span {...fadeIn} className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block">Our Story</motion.span>
              <motion.h2 {...fadeIn} className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">Crafting Memories <br /> Through Culinary Excellence</motion.h2>
              <motion.p {...fadeIn} className="text-white/60 text-lg font-light leading-relaxed mb-10">
                Founded on the principles of artisan craftsmanship and exceptional service, THE PLACE has become a destination for those who seek more than just a meal. Our award-winning chefs source the finest local ingredients to create dishes that tell a story.
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                <div className="flex items-start space-x-4">
                  <Star className="text-[#c5a368] shrink-0" />
                  <div>
                    <h4 className="text-white font-serif text-lg mb-1">Authentic Taste</h4>
                    <p className="text-white/40 text-sm">Recipes passed down through generations.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="text-[#c5a368] shrink-0" />
                  <div>
                    <h4 className="text-white font-serif text-lg mb-1">Exquisite Service</h4>
                    <p className="text-white/40 text-sm">Personalized attention to every detail.</p>
                  </div>
                </div>
              </div>
              
              <Link to="/about" className="text-white border-b-2 border-[#c5a368] pb-2 text-sm uppercase tracking-widest font-bold hover:text-[#c5a368] transition-colors">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span {...fadeIn} className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block">Testimonials</motion.span>
          
          <div className="max-w-3xl mx-auto">
            <motion.p 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="text-2xl md:text-4xl font-serif text-white italic mb-12 leading-relaxed"
            >
              "The most exquisite dining experience I've had in years. The Wagyu Ribeye was transformative, but the service truly stole the show."
            </motion.p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/150?u=1" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="text-left">
                <h5 className="text-white font-bold text-sm">Eleanor Vance</h5>
                <p className="text-white/40 text-[10px] uppercase tracking-widest">Travel & Lifestyle Editor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#c5a368] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h2 {...fadeIn} className="text-4xl md:text-6xl font-serif text-white mb-10">Ready for an Unforgettable <br /> Evening?</motion.h2>
          <motion.div {...fadeIn}>
            <Link to="/reservations" className="bg-[#c5a368] text-white px-12 py-5 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all inline-block shadow-2xl">
              Secure Your Table
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
