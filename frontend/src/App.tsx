import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import CatGrid from './components/CatGrid'
import ChatBot from './components/ChatBot'
import AddCatModal from './components/AddCatModal'
import AIRecommendModal from './components/AIRecommendModal'
import { motion } from 'framer-motion'
import { getAllCats, searchCats, type Cat } from './services/cat.service'
import { Sparkles } from 'lucide-react'

function App() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAiRecommend = (recommendedCats: Cat[]) => {
    setCats(recommendedCats);
    document.getElementById('cats')?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchCatsList = async (query = '') => {
    setLoading(true);
    try {
      const response = query
        ? await searchCats(query)
        : await getAllCats();

      if (response.success) {
        setCats(response.data);
      }
    } catch (err) {
      console.error('Error fetching cats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatsList();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchCatsList(query);
  };

  return (
    <div className="App">
      <Navbar
        onAddClick={() => setIsModalOpen(true)}
        onSearch={handleSearch}
        onAiClick={() => setIsAiModalOpen(true)}
      />

      {isModalOpen && (
        <AddCatModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => fetchCatsList(searchQuery)}
        />
      )}

      {isAiModalOpen && (
        <AIRecommendModal
          isOpen={isAiModalOpen}
          onClose={() => setIsAiModalOpen(false)}
          onRecommend={handleAiRecommend}
        />
      )}

      <header className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span style={{ color: 'var(--primary-light)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Premium Feline Companions</span>
          <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', marginTop: '1rem' }}>
            Find Your Tiny <span className="text-gradient">Soulmate</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Discover the most adorable, kid-friendly, and apartment-perfect cats with the help of our intelligent AI assistant.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }} onClick={() => setIsAiModalOpen(true)}>
              <Sparkles size={20} /> Smart Match AI
            </button>
            <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }} onClick={() => document.getElementById('cats')?.scrollIntoView({ behavior: 'smooth' })}>
              Browse All
            </button>
          </div>
        </motion.div>
      </header>

      <section id="cats">
        <CatGrid cats={cats} loading={loading} />
      </section>

      <section id="ai-assistant" style={{ background: 'rgba(15, 23, 42, 0.5)', padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Have Questions?</h2>
          <p style={{ color: 'var(--text-muted)' }}>Our AI consultant is here to help you find the right match.</p>
        </div>
        <ChatBot />
      </section>

      <footer style={{ padding: '4rem 2rem', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <h3 className="text-gradient" style={{ margin: 0 }}>TinyCats</h3>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>© 2024 TinyCats Premium Adoption Service. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
