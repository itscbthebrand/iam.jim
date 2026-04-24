import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MessageCircle, User, ArrowRight, Check } from 'lucide-react';
import { db, handleFirestoreError } from '../lib/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

export default function ReviewSection({ reviews }: { reviews: any[] }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) 
    : '5.0';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        userName: userName || 'Anonymous Client',
        rating,
        comment,
        createdAt: Timestamp.now()
      });
      setIsSuccess(true);
      setComment('');
      setUserName('');
      setRating(5);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err) {
      handleFirestoreError(err, 'write', 'reviews');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Stats & Form */}
          <div>
            <h2 className="text-5xl font-bold mb-6">CLIENT <span className="text-brand-gradient">FEEDBACK</span></h2>
            <div className="flex items-center gap-6 mb-12">
              <div className="text-6xl font-black text-white">{averageRating}</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < Math.round(Number(averageRating)) ? '#a855f7' : 'none'} className="text-brand-primary" />
                  ))}
                </div>
                <p className="text-zinc-500 text-sm">{reviews.length} total reviews</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="glass p-8 rounded-[32px] border-white/10 space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <MessageCircle size={18} className="text-brand-secondary" /> Submit Your Review
              </h3>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="p-1 transition-transform active:scale-95"
                    >
                      <Star 
                        size={32} 
                        fill={(hover || rating) >= star ? '#a855f7' : 'none'} 
                        className={(hover || rating) >= star ? 'text-brand-primary' : 'text-zinc-700'} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <input 
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Your Name (Optional)"
                  className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl focus:border-brand-primary focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <textarea 
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="How was your experience?"
                  rows={4}
                  className="w-full px-5 py-4 bg-white/5 border border-white/5 rounded-2xl focus:border-brand-primary focus:outline-none transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                  isSuccess ? 'bg-green-500' : 'bg-brand-primary hover:bg-brand-primary/90'
                }`}
              >
                {isSubmitting ? 'Sending...' : isSuccess ? <><Check /> Submitted!</> : <><ArrowRight /> Post Review</>}
              </button>
            </form>
          </div>

          {/* Review List */}
          <div className="relative">
             <div className="flex flex-col gap-4 max-h-[700px] overflow-y-auto pr-4 scrollbar-hide">
                {reviews.map((review, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={review.id}
                    className="p-6 glass rounded-3xl border-white/5 flex gap-5"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                      <User size={24} className="text-brand-primary" />
                    </div>
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold">{review.userName}</h4>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, s) => (
                            <Star key={s} size={12} fill={s < review.rating ? '#ec4899' : 'none'} className="text-brand-secondary" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed italic">"{review.comment}"</p>
                      <p className="text-[10px] text-zinc-600 mt-4 font-mono">
                        {new Date(review.createdAt?.toDate()).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
                {reviews.length === 0 && (
                  <div className="text-center py-20 text-zinc-700">
                    <p>No reviews yet. Be the first to share your experience!</p>
                  </div>
                )}
             </div>
             <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#030303] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
