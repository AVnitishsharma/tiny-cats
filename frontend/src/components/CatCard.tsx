import React from 'react';
import { Heart, Maximize2, Zap, Home, Baby } from 'lucide-react';
import type { Cat } from '../services/cat.service';
import { motion } from 'framer-motion';

interface CatCardProps {
    cat: Cat;
}

const CatCard: React.FC<CatCardProps> = ({ cat }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
            style={{ overflow: 'hidden', padding: 0 }}
        >
            <div style={{ position: 'relative', height: '220px', width: '100%' }}>
                <img
                    src={cat.image}
                    alt={cat.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop';
                    }}
                />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
                    {cat.kidsFriendly && <div style={{ background: 'rgba(20, 184, 166, 0.9)', padding: '0.25rem', borderRadius: '50%', color: 'white' }} title="Kid Friendly"><Baby size={16} /></div>}
                    {cat.apartmentFriendly && <div style={{ background: 'rgba(99, 102, 241, 0.9)', padding: '0.25rem', borderRadius: '50%', color: 'white' }} title="Apartment Friendly"><Home size={16} /></div>}
                </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{cat.name}</h3>
                    <span style={{ fontSize: '0.875rem', padding: '0.25rem 0.5rem', background: 'var(--border)', borderRadius: '0.5rem', color: 'var(--primary-light)' }}>{cat.breed}</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {cat.description}
                </p>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
                        <Zap size={14} style={{ color: '#fbbf24' }} /> {cat.energyLevel}/5
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
                        <Maximize2 size={14} style={{ color: '#38bdf8' }} /> {cat.lifeSpan} yrs
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                        <Heart size={16} /> Adopt Me
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default CatCard;
