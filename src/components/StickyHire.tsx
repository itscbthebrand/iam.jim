import { motion } from 'motion/react';
import { MessageSquare, ArrowUpRight } from 'lucide-react';

export default function StickyHire() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-8 right-8 z-[60] flex items-center gap-2"
    >
      <a 
        href="https://wa.me/+8801886261487" 
        target="_blank" 
        rel="noreferrer"
        className="group relative flex items-center gap-3 bg-white text-black px-6 py-4 rounded-2xl font-bold shadow-2xl transition-all hover:pr-8 hover:bg-zinc-200"
      >
        <div className="relative">
          <MessageSquare size={20} fill="black" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
          </span>
        </div>
        <span>Hire Me</span>
        <ArrowUpRight size={18} className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all" />
      </a>
    </motion.div>
  );
}
