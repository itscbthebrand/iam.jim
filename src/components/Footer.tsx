import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="px-12 py-10 border-t border-white/5 bg-black/50 backdrop-blur-md flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold gap-6">
      <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-[9px] text-zinc-300">Available for new projects</span>
      </div>

      <div className="flex flex-wrap justify-center gap-8">
        <span>Projects: 240+</span>
        <span>Clients: 85</span>
        <span>Exp: 4 Years</span>
      </div>
      
      <div className="flex gap-6">
        <a href="https://wa.me/+8801886261487" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
        <a href="https://m.me/jim.moktadir" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Messenger</a>
        <a href="https://instagram.com/jim_moktadir_nst" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
      </div>
    </footer>
  );
}
