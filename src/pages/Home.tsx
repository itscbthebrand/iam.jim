import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Portfolio from '../components/Portfolio';
import Reviews from '../components/ReviewSection';
import About from '../components/About';
import Services from '../components/Services';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import StickyHire from '../components/StickyHire';
import SocialFeed from '../components/SocialFeed';
import { motion } from 'motion/react';
import { db, handleFirestoreError } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function Home() {
  const [projects, setProjects] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const qP = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubscribeP = onSnapshot(qP, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (err) => handleFirestoreError(err, 'list', 'projects'));

    const qR = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribeR = onSnapshot(qR, (snapshot) => {
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (err) => handleFirestoreError(err, 'list', 'reviews'));

    return () => {
      unsubscribeP();
      unsubscribeR();
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative overflow-hidden"
    >
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-primary/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-secondary/10 blur-[120px] rounded-full" />
      </div>

      <Navbar />
      <Hero />
      <div id="portfolio">
        <Portfolio projects={projects} />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="services">
        <Services />
      </div>
      <Stats />
      <div id="reviews">
        <Reviews reviews={reviews} />
      </div>
      <SocialFeed />
      <div id="contact">
        <Contact />
      </div>
      <StickyHire />
      <Footer />
    </motion.div>
  );
}

function Stats() {
  const stats = [
    { label: 'Projects Completed', value: '150+' },
    { label: 'Happy Clients', value: '80+' },
    { label: 'Videos Produced', value: '2k+' },
    { label: 'Years Experience', value: '4+' },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <h3 className="text-4xl md:text-5xl font-bold mb-2 text-brand-gradient">{stat.value}</h3>
            <p className="text-zinc-500 text-sm tracking-widest uppercase">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
