import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ExternalLink } from 'lucide-react';

export default function Portfolio({ projects }: { projects: any[] }) {
  const [filter, setFilter] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const categories = ['All', 'Ads', 'Documentary', 'Motion Graphics', '3D', 'Digital Content'];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  // Helper to extract YouTube ID or return URL
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      return (match && match[2].length === 11) 
        ? `https://www.youtube.com/embed/${match[2]}?autoplay=1` 
        : url;
    }
    return url;
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-sm uppercase tracking-[0.2em] font-bold text-zinc-500">Featured Works</h2>
          <div className="flex gap-6 text-xs font-bold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`transition-all relative py-2 ${
                  filter === cat 
                    ? 'text-brand-primary' 
                    : 'text-zinc-600 hover:text-zinc-400'
                }`}
              >
                {cat}
                {filter === cat && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-brand-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="group glass rounded-3xl overflow-hidden border-white/5 cursor-pointer"
                onClick={() => setSelectedVideo(project.videoUrl)}
              >
                <div className="aspect-video relative overflow-hidden bg-zinc-900 group">
                  {/* Placeholder/Thumbnail */}
                  <img 
                    src={`https://img.youtube.com/vi/${getEmbedUrl(project.videoUrl).split('/').pop()?.split('?')[0]}/maxresdefault.jpg`} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800';
                    }}
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-x-4 bottom-4 p-4 glass rounded-2xl border-white/10 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-between z-20">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">{project.category}</span>
                      <p className="text-sm font-bold truncate max-w-[150px]">{project.title}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center">
                      <Play fill="currentColor" size={16} />
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 left-4 z-10">
                     <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                       {project.category}
                     </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold group-hover:text-brand-primary transition-colors truncate">{project.title}</h3>
                  <div className="mt-4 flex items-center justify-between text-zinc-500 text-xs">
                    <span className="font-bold tracking-widest uppercase text-[10px]">Play Reel</span>
                    <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-32 text-center text-zinc-600">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12"
          >
            <div 
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
              onClick={() => setSelectedVideo(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video glass rounded-[32px] overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-black rounded-full text-white transition-all"
              >
                <X size={24} />
              </button>
              <iframe
                src={getEmbedUrl(selectedVideo)}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
