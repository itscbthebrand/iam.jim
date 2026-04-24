import { motion } from 'motion/react';
import { Instagram, ArrowUpRight } from 'lucide-react';

export default function SocialFeed() {
  const feedItems = [
    { id: 1, url: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=800" },
    { id: 2, url: "https://images.unsplash.com/photo-1492691523569-fa3d46a706cd?auto=format&fit=crop&q=80&w=800" },
    { id: 3, url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800" },
    { id: 4, url: "https://images.unsplash.com/photo-1601506521937-0121a7fc996e?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-zinc-500 mb-2">Social Presence</h2>
            <h3 className="text-4xl font-bold">LATEST FROM <span className="text-brand-gradient">INSTAGRAM</span></h3>
          </div>
          <a 
            href="https://instagram.com/jim_moktadir_nst" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-6 py-3 glass rounded-full hover:bg-white/10 transition-all font-bold text-sm"
          >
            <Instagram size={18} className="text-brand-primary" />
            @jim_moktadir_nst
            <ArrowUpRight size={14} className="text-zinc-500" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {feedItems.map((item, i) => (
            <motion.a
              key={item.id}
              href="https://instagram.com/jim_moktadir_nst"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-square rounded-2xl overflow-hidden group"
            >
              <img 
                src={item.url} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                alt="Instagram post" 
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={32} className="text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
