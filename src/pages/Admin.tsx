import { useState, useEffect } from 'react';
import { db, handleFirestoreError } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import { motion } from 'motion/react';
import { Plus, Trash2, Edit, LogOut, Video, Layout, Tag, Link as LinkIcon, Save, X } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Admin() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [password, setPassword] = useState('');
  const [projects, setProjects] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    videoUrl: '',
    category: 'Motion Graphics',
    thumbnailUrl: ''
  });

  useEffect(() => {
    const savedAuth = localStorage.getItem('jim_admin_auth');
    if (savedAuth === 'true') setIsAuthorized(true);
  }, []);

  useEffect(() => {
    if (!isAuthorized) return;

    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProjects(projs);
    }, (err) => handleFirestoreError(err, 'list', 'projects'));

    return () => unsubscribe();
  }, [isAuthorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'amijim') {
      setIsAuthorized(true);
      localStorage.setItem('jim_admin_auth', 'true');
    } else {
      alert('Invalid Password');
    }
  };

  const handleLogout = () => {
    setIsAuthorized(false);
    localStorage.removeItem('jim_admin_auth');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (isEditing) {
        const project = projects.find(p => p.id === isEditing);
        await updateDoc(doc(db, 'projects', isEditing), {
          ...formData,
          createdAt: project.createdAt // Preserve creation date as per security rules
        });
        setIsEditing(null);
      } else {
        await addDoc(collection(db, 'projects'), {
          ...formData,
          createdAt: Timestamp.now()
        });
      }
      setFormData({ title: '', videoUrl: '', category: 'Motion Graphics', thumbnailUrl: '' });
    } catch (err) {
      handleFirestoreError(err, 'write', 'projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (project: any) => {
    setIsEditing(project.id);
    setFormData({
      title: project.title,
      videoUrl: project.videoUrl,
      category: project.category,
      thumbnailUrl: project.thumbnailUrl || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', 'projects');
      }
    }
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 glass rounded-3xl border border-white/10"
        >
          <h1 className="text-3xl font-bold mb-6 text-center text-brand-gradient">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter Access Key"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-brand-primary transition-all text-white"
            />
            <button 
              type="submit"
              className="w-full py-4 bg-brand-primary rounded-2xl font-semibold hover:bg-brand-primary/80 transition-all"
            >
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-bold text-brand-gradient">Admin Dashboard</h1>
            <p className="text-zinc-500 mt-2">Manage your creative portfolio</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-all font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Form */}
          <div className="lg:col-span-1">
            <motion.div 
              layout
              className="sticky top-12 glass rounded-3xl p-8 border border-white/10"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                {isEditing ? <Edit className="text-brand-primary" /> : <Plus className="text-brand-primary" />}
                {isEditing ? 'Edit Project' : 'Add Project'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm text-zinc-400 flex items-center gap-2">
                    <Layout size={14} /> Project Title
                  </label>
                  <input
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="E.g., Gourmet Restaurant Ad"
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl focus:border-brand-primary/50 focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-zinc-400 flex items-center gap-2">
                    <LinkIcon size={14} /> Video URL (YouTube/Direct)
                  </label>
                  <input
                    required
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl focus:border-brand-primary/50 focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-zinc-400 flex items-center gap-2">
                    <Tag size={14} /> Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl focus:border-brand-primary/50 focus:outline-none transition-all appearance-none"
                  >
                    <option value="Ads">Ads</option>
                    <option value="Documentary">Documentary</option>
                    <option value="Motion Graphics">Motion Graphics</option>
                    <option value="3D">3D</option>
                    <option value="Digital Content">Digital Content</option>
                    <option value="Subtitle">Subtitle</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <button 
                    disabled={isLoading}
                    type="submit"
                    className="flex-1 py-4 bg-brand-primary rounded-xl font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Save size={18} />
                    {isEditing ? 'Update' : 'Publish'}
                  </button>
                  {isEditing && (
                    <button 
                      onClick={() => {
                        setIsEditing(null);
                        setFormData({ title: '', videoUrl: '', category: 'Motion Graphics', thumbnailUrl: '' });
                      }}
                      className="px-4 py-4 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition-all"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Project List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Video className="text-brand-secondary" />
              Existing Projects ({projects.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <motion.div 
                  layout
                  key={proj.id}
                  className="glass p-5 rounded-2xl border border-white/5 relative group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary bg-brand-secondary/10 px-2 py-1 rounded-md">
                        {proj.category}
                      </span>
                      <h3 className="text-lg font-semibold mt-2">{proj.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEdit(proj)}
                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-zinc-400 hover:text-white"
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(proj.id)}
                        className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-all text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-white/5">
                    {/* Simplified video preview if needed or just an icon */}
                    <div className="w-full h-full flex items-center justify-center">
                      <Video size={32} className="text-zinc-700" />
                    </div>
                  </div>
                </motion.div>
              ))}
              {projects.length === 0 && (
                <div className="col-span-full py-20 text-center glass rounded-3xl border-dashed border-white/10">
                  <Video size={48} className="mx-auto mb-4 text-zinc-800" />
                  <p className="text-zinc-500">No projects added yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
