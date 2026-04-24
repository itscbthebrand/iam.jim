import { motion } from 'motion/react';
import { Play, ArrowRight, MessageSquare } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-block px-3 py-1 bg-brand-primary/10 border border-brand-primary/20 rounded-full text-brand-primary text-xs font-bold uppercase tracking-widest mb-6">
            Motion Designer & Video Editor
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.9]">
            Visual Storytelling <br />
            <span className="text-brand-gradient">Without Limits.</span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            Crafting high-end motion graphics and documentary-style edits using mobile-first creative tools. Specializing in food ads and digital content.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#portfolio"
              className="px-8 py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all shadow-lg shadow-white/5"
            >
              View Portfolio <ArrowRight size={20} />
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              Hire Me <MessageSquare size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl group">
             <img 
               src="https://iili.io/B4Pi3Ob.jpg" 
               alt="Jim Moktadir" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>
             <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest">Recent Project</p>
                    <p className="text-sm font-bold">Food Ad: Midnight Diner</p>
                  </div>
                  <div className="text-brand-primary font-mono text-sm">00:45</div>
                </div>
             </div>
          </div>
          
          {/* Animated Rating Badge */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-6 -right-6 w-32 h-32 bg-white/5 backdrop-blur-lg border border-white/10 rounded-full flex flex-col items-center justify-center p-2 shadow-2xl"
          >
            <span className="text-2xl font-bold">4.9</span>
            <div className="flex text-yellow-500 text-[10px]">★★★★★</div>
            <span className="text-[8px] uppercase tracking-tighter text-zinc-400">150+ Reviews</span>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-20 flex flex-col items-center gap-2 text-zinc-500"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to explore</span>
        <div className="w-px h-12 bg-linear-to-b from-brand-primary to-transparent" />
      </motion.div>
    </section>
  );
}
