import { motion } from 'motion/react';
import { Sparkles, MonitorStop, Smartphone, Film, Layers } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-primary/10 blur-3xl rounded-full" />
            <div className="glass p-12 rounded-[48px] relative z-10">
              <h2 className="text-4xl font-bold mb-8 italic font-display">CREATIVITY OVER EQUIPMENT</h2>
              <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
                <p>
                  I am Jim Moktadir, a self-driven creative editor who believes that a compelling story doesn't need a thousand-dollar setup—it needs vision.
                </p>
                <p>
                  Specializing in Android-based professional tools like <span className="text-white font-semibold">CapCut</span> and other high-end mobile apps, I deliver results that rival industry standards. My focus is on the soul of the edit: the movement, the rhythm, and the emotional resonance.
                </p>
                <p>
                  Whether it's a cinematic documentary or a high-energy restaurant ad, I pour my passion for motion graphics into every frame.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <FeatureCard 
               icon={<Smartphone className="text-brand-primary" />} 
               title="Mobile Expert" 
               desc="Pushing the boundaries of mobile-based editing tools."
             />
             <FeatureCard 
               icon={<Film className="text-brand-secondary" />} 
               title="Storyteller" 
               desc="Turning raw footage into meaningful narratives."
             />
             <FeatureCard 
               icon={<Layers className="text-brand-accent" />} 
               title="Motion Pro" 
               desc="Seamless transitions and dynamic graphics."
             />
             <FeatureCard 
               icon={<MonitorStop className="text-white" />} 
               title="3D Artist" 
               desc="Exploring the future of 3D visual content."
             />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 glass rounded-3xl border-white/5 hover:border-white/10 transition-all group"
    >
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
