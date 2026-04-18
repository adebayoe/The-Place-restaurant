import { motion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Send to internal API for dashboard
      const internalRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      // Send to Formspree for email notifications
      const formspreeRes = await fetch('https://formspree.io/f/xqewqnne', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          _subject: `New Contact Message from ${formData.name}`,
          type: 'Contact Inquiry'
        })
      });

      if (internalRes.ok || formspreeRes.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-32">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
            >
              Get in Touch
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-serif text-white mb-10 leading-tight"
            >
              We'd Love To <br /><span className="italic">Hear From You</span>
            </motion.h1>
            
            <div className="space-y-12 mb-16">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368] group-hover:bg-[#c5a368] group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-1 uppercase tracking-tighter">Location</h4>
                  <p className="text-white/40 text-sm leading-relaxed max-w-[250px]">
                    3,Ibiyemi street,off Igando Multipurpose.100001
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368] group-hover:bg-[#c5a368] group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-1 uppercase tracking-tighter">Reservations</h4>
                  <p className="text-white/40 text-sm leading-relaxed">+2347047362418</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368] group-hover:bg-[#c5a368] group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-1 uppercase tracking-tighter">Email</h4>
                  <p className="text-white/40 text-sm leading-relaxed">adebayoe248@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <span className="text-white/20 text-[10px] uppercase tracking-widest block mb-4 w-full">Follow Our Journey</span>
            </div>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/40 hover:text-[#c5a368] hover:border-[#c5a368] transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/[0.03] p-10 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-md"
          >
            {success ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 text-emerald-500">
                  <Send size={40} />
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 uppercase tracking-tighter">Message Sent!</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-10">We have received your message and will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="bg-white/5 text-white/50 px-8 py-3 rounded-full text-[10px] uppercase font-bold tracking-widest hover:text-white hover:bg-white/10 transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Email</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Phone</label>
                      <input 
                        type="tel" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                        placeholder="+2347047362418"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Message</label>
                    <textarea 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors h-48 resize-none"
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c5a368] text-white py-5 rounded-xl text-sm uppercase tracking-[0.2em] font-bold hover:bg-[#b08e56] transition-all flex items-center justify-center gap-3"
                >
                  {loading ? 'Sending...' : <>Send Message <Send size={16} /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
