import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import { db } from './lib/firebase';
import { doc, getDocFromCache, getDocFromServer } from 'firebase/firestore';

export default function App() {
  useEffect(() => {
    // Critical Connection Test
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error: any) {
        if (error.message?.includes('Missing or insufficient permissions')) {
          // This is expected for the 'test' collection since we denied it, 
          // but confirms the rules are active and responding.
          console.log("Firebase Rules are active.");
        } else if (error.message?.includes('the client is offline')) {
          console.error("Please check your Firebase configuration or internet connection.");
        }
      }
    };
    testConnection();
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}
