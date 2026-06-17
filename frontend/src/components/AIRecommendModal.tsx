import React, { useState } from 'react';
import { Sparkles, X, Loader2, Info } from 'lucide-react';
import { getAIRecommendation } from '../services/ai.service';
import { motion, AnimatePresence } from 'framer-motion';
import type { Cat } from '../services/cat.service';

interface AIRecommendModalProps {
    isOpen: boolean;
    onClose: () => void;
    onRecommend: (cats: Cat[]) => void;
}

const AIRecommendModal: React.FC<AIRecommendModalProps> = ({ isOpen, onClose, onRecommend }) => {
    const [prefs, setPrefs] = useState({
        kidsFriendly: false,
        aparmentFriendly: false
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await getAIRecommendation(prefs);
            if (response.success) {
                onRecommend(response.data);
                onClose();
            } else {
                setError('No cats found matching these preferences.');
            }
        } catch (err) {
            setError('Failed to get AI recommendations.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(5px)'
                }}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="glass-card"
                    style={{ width: '100%', maxWidth: '450px' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                                <Sparkles size={20} color="white" />
                            </div>
                            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>AI Smart Match</h2>
                        </div>
                        <button onClick={onClose} className="btn btn-outline" style={{ padding: '0.5rem' }}>
                            <X size={20} />
                        </button>
                    </div>

                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                        Our AI will scan our database to find the perfect cat companion based on your living situation and family.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="glass-card" style={{ padding: '1rem', background: 'rgba(15, 23, 42, 0.3)' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', marginBottom: '1rem' }}>
                                <input
                                    type="checkbox"
                                    checked={prefs.kidsFriendly}
                                    onChange={(e) => setPrefs(p => ({ ...p, kidsFriendly: e.target.checked }))}
                                    style={{ width: '20px', height: '20px' }}
                                />
                                <div>
                                    <span style={{ display: 'block', fontWeight: 600 }}>Kid Friendly</span>
                                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Safe and gentle for families with children.</span>
                                </div>
                            </label>

                            <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={prefs.aparmentFriendly}
                                    onChange={(e) => setPrefs(p => ({ ...p, aparmentFriendly: e.target.checked }))}
                                    style={{ width: '20px', height: '20px' }}
                                />
                                <div>
                                    <span style={{ display: 'block', fontWeight: 600 }}>Apartment Friendly</span>
                                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Calm cats that thrive in smaller living spaces.</span>
                                </div>
                            </label>
                        </div>

                        {error && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)', fontSize: '0.875rem' }}>
                                <Info size={16} />
                                <span>{error}</span>
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', height: '50px' }} disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                            {loading ? 'Analyzing...' : 'Find My Match'}
                        </button>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AIRecommendModal;
