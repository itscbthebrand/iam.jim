import { motion } from 'motion/react';
import { Mail, MessageCircle, Send, Phone, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="glass rounded-[48px] overflow-hidden border-white/10 grid grid-cols-1 lg:grid-cols-2">
          
          {/* Info Side */}
          <div className="p-12 md:p-16 bg-brand-primary/5 flex flex-col justify-between">
            <div>
              <h2 className="text-5xl font-bold mb-6">READY TO <br /><span className="text-brand-gradient">CREATE?</span></h2>
              <p className="text-zinc-400 text-lg mb-12">Let's turn your vision into a visual masterpiece. Contact me for project inquiries, collaborations, or just to say hi.</p>
              
              <div className="space-y-6">
                <ContactItem icon={<Mail />} label="Email" value="jimmoktadir@gmail.com" href="mailto:jimmoktadir@gmail.com" />
                <ContactItem icon={<Phone />} label="WhatsApp" value="+880 1886 261487" href="https://wa.me/+8801886261487" />
                <div className="flex gap-4 pt-4">
                   <SocialIcon icon={<Instagram />} href="https://instagram.com/jim_moktadir_nst" />
                   <SocialIcon icon={<MessageCircle />} href="https://m.me/jim.moktadir" />
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 md:p-16 border-l border-white/5">
            <form className="space-y-6" action="mailto:jimmoktadir@gmail.com" method="post" encType="text/plain">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="First Name" name="name" placeholder="Jim" />
                  <Input label="Last Name" name="lastname" placeholder="Moktadir" />
               </div>
               <Input label="Email Address" name="email" type="email" placeholder="client@example.com" />
               <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Details</label>
                  <textarea 
                    name="message"
                    rows={4}
                    placeholder="Tell me about your video project..."
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-primary focus:outline-none transition-all resize-none"
                  />
               </div>
               <button type="submit" className="w-full py-5 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all">
                 Send Message <Send size={18} />
               </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) {
  const Component = href ? 'a' : 'div';
  return (
    <Component href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 group cursor-pointer no-underline text-white">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-500 group-hover:text-brand-primary group-hover:bg-brand-primary/10 transition-all">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </Component>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{label}</label>
      <input 
        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-brand-primary focus:outline-none transition-all"
        {...props}
      />
    </div>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="p-4 glass rounded-2xl hover:bg-brand-primary hover:text-white transition-all text-zinc-400">
      {icon}
    </a>
  );
}
