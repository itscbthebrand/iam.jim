import { motion } from 'motion/react';
import { Camera, Film, Type, Move, ShoppingBag } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "Ads Video Editing",
      desc: "Specialized in high-conversion food and restaurant ads that make people hungry.",
      icon: <ShoppingBag />,
      color: "from-orange-500/20 to-red-500/20",
      accent: "text-orange-500"
    },
    {
      title: "Documentary Editing",
      desc: "Thoughtful pacing and story structure for compelling non-fiction content.",
      icon: <Film />,
      color: "from-blue-500/20 to-brand-primary/20",
      accent: "text-blue-500"
    },
    {
      title: "Motion Graphics",
      desc: "Dynamic intros, transitions, and graphical overlays that pop.",
      icon: <Move />,
      color: "from-brand-primary/20 to-brand-secondary/20",
      accent: "text-brand-primary"
    },
    {
      title: "Subtitle Integration",
      desc: "Professional, stylized subtitles optimized for social media engagement.",
      icon: <Type />,
      color: "from-green-500/20 to-emerald-500/20",
      accent: "text-green-500"
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">WHAT I <span className="text-brand-gradient">OFFER</span></h2>
          <p className="text-zinc-500 max-w-xl mx-auto">Premium services tailored for brands and creators looking to elevate their visual presence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={ `group p-8 md:p-12 glass rounded-[40px] border-white/5 relative overflow-hidden hover:scale-[1.02] transition-all duration-500` }
            >
              <div className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 ${service.accent}`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-lg">{service.desc}</p>
                
                <div className="mt-8 flex items-center gap-2 text-brand-primary font-bold text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all">
                  <span>Enquire Now</span>
                  <Camera size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
