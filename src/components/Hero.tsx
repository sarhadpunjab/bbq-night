import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden bg-dark-1">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-dark-1 via-dark-1/80 to-dark-1/40" />

      {/* Floating Badge (Top Right) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute top-[100px] right-6 md:right-10 z-20 hidden md:flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full text-xs font-bold shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
      >
        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        <span>#1 BBQ in KL – OpenRice 2024</span>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl md:text-[72px] font-extrabold text-white leading-[0.9] uppercase tracking-[-2px] mb-6"
        >
          Malaysia's Most <span className="block text-brand">Legendary</span> BBQ Night
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg opacity-90 text-white font-normal mb-8 max-w-[480px] mx-auto leading-[1.5]"
        >
          Fire-grilled perfection, under the stars, every Friday & Saturday
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-5"
        >
          <a 
            href="#book" 
            className="w-full sm:w-auto px-[28px] py-[14px] bg-brand hover:bg-brand-hover text-white rounded-lg font-semibold text-sm transition-all"
          >
            Book Your Table
          </a>
          <a 
            href="#menu" 
            className="w-full sm:w-auto px-[28px] py-[14px] border border-white/40 hover:border-white text-white rounded-lg font-semibold text-sm transition-colors"
          >
            See Tonight's Menu
          </a>
        </motion.div>
      </div>

    </section>
  );
}
