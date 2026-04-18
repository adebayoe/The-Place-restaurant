import { motion } from 'motion/react';

export default function Legal({ type }: { type: 'privacy' | 'terms' }) {
  const content = type === 'privacy' ? {
    title: 'Privacy Policy',
    desc: 'How we handle your data with care and transparency.',
    body: `
      At THE PLACE, your privacy is our priority. We collect minimal information required to process your reservations and improve our culinary offerings.
      
      1. Information Collection: We collect names, emails, and phone numbers for booking purposes.
      2. Data Usage: Your data is never sold. It is used exclusively for service confirmation and occasional newsletters if you opt-in.
      3. Security: We use industry-standard encryption to protect your personal information.
      4. Cookies: Our site uses essential cookies to ensure a smooth browsing experience.
    `
  } : {
    title: 'Terms & Conditions',
    desc: 'The rules of engagement for our fine dining sanctuary.',
    body: `
      Welcome to THE PLACE. By using our website and services, you agree to the following terms:
      
      1. Reservations: We hold tables for 15 minutes past the booking time. Please call if you are running late.
      2. Cancellations: Please cancel at least 24 hours in advance for parties of 6 or more.
      3. Dress Code: Our atmosphere is "Elegant Casual".
      4. Liability: THE PLACE is not responsible for any personal items left unattended.
    `
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen py-32">
      <div className="max-w-3xl mx-auto px-4">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[#c5a368] text-xs uppercase tracking-[0.4em] font-bold mb-6 block"
        >
          Legal Information
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-serif text-white mb-6 uppercase tracking-tight"
        >
          {content.title}
        </motion.h1>
        <p className="text-white/40 text-lg font-light mb-16 leading-relaxed italic">{content.desc}</p>
        
        <div className="prose prose-invert max-w-none">
          {content.body.split('\n').map((line, i) => (
            <p key={i} className="text-white/60 mb-6 leading-relaxed text-sm">
              {line.trim()}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
