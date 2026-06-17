import React, { useState } from 'react';
import { X, Upload, Save, Loader2 } from 'lucide-react';
import { createCat, type Cat } from '../services/cat.service';
import { motion, AnimatePresence } from 'framer-motion';

interface AddCatModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const AddCatModal: React.FC<AddCatModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState<Omit<Cat, '_id'>>({
        name: '',
        breed: '',
        description: '',
        kiddFrendly: false,
        apparmentFrendly: false,
        image: '',
        lifeSpan: 1,
        energyLevel: 3,
        color: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked :
                type === 'number' ? Number(value) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await createCat(formData as Cat);
            if (response.success) {
                onSuccess();
                onClose();
            } else {
                setError(response.message || 'Failed to create cat');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error connecting to server');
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
                    style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                        <h2 style={{ margin: 0 }}>Add New Tiny Cat</h2>
                        <button onClick={onClose} className="btn btn-outline" style={{ padding: '0.5rem' }}>
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Cat Name</label>
                                <input required name="name" className="input" placeholder="e.g. Whiskers" value={formData.name} onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Breed</label>
                                <input required name="breed" className="input" placeholder="e.g. Persian" value={formData.breed} onChange={handleChange} />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Description</label>
                            <textarea required name="description" className="input" style={{ minHeight: '80px', resize: 'vertical' }} placeholder="Describe the cat's personality..." value={formData.description} onChange={handleChange} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Image URL</label>
                                <input required name="image" className="input" placeholder="https://..." value={formData.image} onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Color</label>
                                <input required name="color" className="input" placeholder="e.g. Ginger" value={formData.color} onChange={handleChange} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Life Span (Years)</label>
                                <input required type="number" name="lifeSpan" className="input" min="1" value={formData.lifeSpan} onChange={handleChange} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Energy Level (1-5)</label>
                                <input required type="number" name="energyLevel" className="input" min="1" max="5" value={formData.energyLevel} onChange={handleChange} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '2rem', padding: '0.5rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                                <input type="checkbox" name="kiddFrendly" checked={formData.kiddFrendly} onChange={handleChange} />
                                <span>Kid Friendly</span>
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                                <input type="checkbox" name="apparmentFrendly" checked={formData.apparmentFrendly} onChange={handleChange} />
                                <span>Apartment Friendly</span>
                            </label>
                        </div>

                        {error && <p style={{ color: 'var(--accent)', fontSize: '0.875rem', margin: 0 }}>{error}</p>}

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
                            <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }} disabled={loading}>
                                {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                {loading ? 'Creating...' : 'Register Cat'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AddCatModal;
