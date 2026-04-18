import { motion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Calendar, Users, Clock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../App';

export default function Reservations() {
  const { refetch } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Send to internal API for dashboard
      const internalRes = await fetch('/api/reservations', {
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
          _subject: `New Reservation Request from ${formData.name}`,
          type: 'Reservation'
        })
      });

      if (internalRes.ok || formspreeRes.ok) {
        setSuccess(true);
        refetch();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center p-12 rounded-3xl bg-white/[0.03] border border-white/10"
        >
          <div className="w-20 h-20 bg-[#c5a368]/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} className="text-[#c5a368]" />
          </div>
          <h2 className="text-3xl font-serif text-white mb-4">Request Received</h2>
          <p className="text-white/50 mb-8 leading-relaxed">
            Thank you, {formData.name}. Your reservation request is being processed. We will email you shortly with a confirmation.
          </p>
          <button 
            onClick={() => setSuccess(false)}
            className="w-full bg-[#c5a368] text-white py-4 rounded-xl text-sm uppercase tracking-widest font-bold hover:bg-[#b08e56] transition-colors"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
            >
              Private Dining
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif text-white mb-10 leading-tight"
            >
              Reserve Your <br /><span className="italic">Experience</span>
            </motion.h1>
            <p className="text-white/40 text-lg font-light leading-relaxed mb-12">
              Secure your place at The Place. Whether it's a romantic evening, a business luncheon, or a grand celebration, we ensure every detail is catered to your requirements.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368]">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg">Lunch & Dinner</h4>
                  <p className="text-white/30 text-xs">Available daily until 11 PM.</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#c5a368]">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg">Group Bookings</h4>
                  <p className="text-white/30 text-xs">For parties of 10+, please call us.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/[0.03] p-10 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Guests</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#c5a368] transition-colors appearance-none"
                    value={formData.guests}
                    onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n} className="bg-black text-white">{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Select Date</label>
                  <input 
                    required
                    type="date" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#c5a368] transition-colors [color-scheme:dark]"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Select Time</label>
                  <input 
                    required
                    type="time" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#c5a368] transition-colors [color-scheme:dark]"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#c5a368] mb-2 font-bold">Special Requests</label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#c5a368] transition-colors h-32 resize-none"
                  placeholder="Tell us about allergies, birthdays, or specific table preferences..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({...formData, specialRequests: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[#c5a368] text-white py-5 rounded-xl text-sm uppercase tracking-[0.2em] font-bold hover:bg-[#b08e56] transition-all disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Request Reservation'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
