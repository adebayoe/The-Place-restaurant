import { motion } from 'motion/react';
import { useApp } from '../App';
import { Calendar, User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const { data } = useApp();
  const posts = data?.blog || [];

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
          >
            The Journal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif text-white mb-10"
          >
            Stories & <span className="italic">Flavors</span>
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
              </div>
              
              <div className="flex items-center gap-4 mb-4 text-[10px] uppercase tracking-widest text-[#c5a368] font-bold">
                <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(post.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><User size={12} /> Admin</span>
              </div>
              
              <h2 className="text-2xl font-serif text-white mb-4 group-hover:text-[#c5a368] transition-colors line-clamp-2">{post.title}</h2>
              <p className="text-white/40 text-sm leading-relaxed mb-6 line-clamp-3">{post.content}</p>
              
              <button className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#c5a368] font-bold group-hover:gap-4 transition-all">
                Read Article <ChevronRight size={14} />
              </button>
            </motion.article>
          ))}
        </div>
        
        {posts.length === 0 && (
          <div className="text-center py-20 text-white/20 uppercase tracking-widest text-xs">
            No articles published yet.
          </div>
        )}
      </div>
    </div>
  );
}
