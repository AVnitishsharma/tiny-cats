import React, { useState } from 'react';
import { Cat, Search, PlusCircle, MessageSquare, Sparkles } from 'lucide-react';

interface NavbarProps {
    onAddClick: () => void;
    onSearch: (query: string) => void;
    onAiClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAddClick, onSearch, onAiClick }) => {
    const [searchValue, setSearchValue] = useState('');

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setSearchValue(val);
        onSearch(val);
    };

    return (
        <nav className="glass-card" style={{ margin: '1rem', borderRadius: '1rem', position: 'sticky', top: '1rem', zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Cat size={28} className="text-gradient" />
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }} className="text-gradient">TinyCats</h1>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        placeholder="Search cats..."
                        className="input"
                        style={{ width: '250px', paddingLeft: '2.5rem' }}
                        value={searchValue}
                        onChange={handleSearchChange}
                    />
                    <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
                <button className="btn btn-outline" onClick={onAddClick}>
                    <PlusCircle size={18} /> Add Cat
                </button>
                <button className="btn btn-primary" onClick={onAiClick}>
                    <Sparkles size={18} /> Smart Match
                </button>
                <button className="btn btn-outline" style={{ padding: '0.75rem' }} onClick={() => document.getElementById('ai-assistant')?.scrollIntoView({ behavior: 'smooth' })}>
                    <MessageSquare size={18} />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
