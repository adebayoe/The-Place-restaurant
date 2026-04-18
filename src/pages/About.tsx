import { motion } from 'motion/react';
import { useApp } from '../App';
import { Award, Heart, ShieldCheck, Soup } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1550966841-3ee7adac16cf?q=80&w=2070&auto=format&fit=crop" 
          alt="Kitchen Scene" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-serif text-white tracking-tight"
          >
            The <span className="italic text-[#c5a368]">Spirit</span> of Taste
          </motion.h1>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-8 block"
          >
            Our Philosophy
          </motion.span>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-4xl text-white font-serif leading-relaxed italic"
          >
            "We believe that every ingredient has a story to tell, and every plate is a canvas for that narrative. Our mission is to elevate the dining experience into a timeless memory."
          </motion.p>
        </div>
      </section>

      {/* Details Grid */}
      <section className="py-32 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { icon: Soup, title: 'Artisan Sourcing', desc: 'We work exclusively with local farmers who share our commitment to organic quality all over the world.' },
            { icon: Award, title: 'Award Winning', desc: 'Recognized globally for culinary innovation and excellence in service.' },
            { icon: ShieldCheck, title: 'Sanctuary of Taste', desc: 'A meticulously designed space to provide comfort and architectural beauty.' },
            { icon: Heart, title: 'With Passion', desc: 'Every dish is prepared with meticulous care by our dedicated culinary team.' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368] mx-auto mb-6 transition-transform group-hover:scale-110 group-hover:bg-[#c5a368]/10">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-serif text-white mb-4 uppercase tracking-tighter">{item.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Chef Profile */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block">The Visionary</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Chef Softconnect <span className="italic"></span></h2>
              <p className="text-white/50 text-lg font-light leading-relaxed mb-8">
                With over two decades of experience in Mr Jeff-starred kitchens across Nigeria,Europe and Asia, Chef Softconnect brings a unique global perspective to The Place. His approach combines traditional French techniques with bold, avant-garde flavors.
              </p>
              <div className="flex space-x-12">
                <div>
                  <h4 className="text-white text-3xl font-serif">25+</h4>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-white text-3xl font-serif">12</h4>
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Culinary Awards</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1583394828560-198044230752?q=80&w=1924&auto=format&fit=crop" 
                alt="Chef" 
                className="w-full rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
