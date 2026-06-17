import React from 'react';
import type { Cat } from '../services/cat.service';
import CatCard from './CatCard';
import { Loader2 } from 'lucide-react';

interface CatGridProps {
    cats: Cat[];
    loading: boolean;
}

const CatGrid: React.FC<CatGridProps> = ({ cats, loading }) => {
    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', gap: '1rem' }}>
                <Loader2 className="animate-spin" size={48} style={{ color: 'var(--primary)' }} />
                <p style={{ color: 'var(--text-muted)' }}>Finding your perfect companions...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Meet the Cats</h2>
                <p style={{ color: 'var(--text-muted)' }}>Browse our collection of adorable tiny cats ready for their new homes.</p>
            </div>

            {cats.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--bg-card)', borderRadius: '1rem', border: '1px dashed var(--border)' }}>
                    <p style={{ color: 'var(--text-muted)' }}>No cats found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid">
                    {cats.map((cat) => (
                        <CatCard key={cat._id} cat={cat} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CatGrid;
