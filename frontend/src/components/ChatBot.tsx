import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { askAI } from '../services/ai.service';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}

const ChatBot: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: "Hi! I'm your TinyCats AI assistant. Ask me anything about our cats or get a recommendation!", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const response = await askAI(input);
            const aiMsg: Message = { id: (Date.now() + 1).toString(), text: response.data || response.message || "I'm not sure how to answer that right now.", sender: 'ai' };
            setMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            setMessages(prev => [...prev, { id: Date.now().toString(), text: "Sorry, I'm having trouble connecting right now.", sender: 'ai' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ paddingBottom: '4rem' }}>
            <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', height: '500px', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(139, 92, 246, 0.1)' }}>
                    <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.75rem' }}>
                        <Sparkles size={20} color="white" />
                    </div>
                    <div>
                        <h3 style={{ margin: 0, fontSize: '1rem' }}>AI Consultant</h3>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Online | Powered by AI</p>
                    </div>
                </div>

                <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{
                                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    maxWidth: '80% shadow',
                                    display: 'flex',
                                    gap: '0.75rem',
                                    flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                                }}
                            >
                                <div style={{
                                    background: msg.sender === 'user' ? 'var(--primary)' : 'var(--border)',
                                    padding: '0.75rem 1rem',
                                    borderRadius: msg.sender === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                                    color: 'white',
                                    fontSize: '0.9rem',
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                                }}>
                                    {msg.text}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {loading && (
                        <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)' }}>
                            <Loader2 size={16} className="animate-spin" />
                            <span style={{ fontSize: '0.8rem' }}>AI is thinking...</span>
                        </div>
                    )}
                </div>

                <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.3)' }}>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <input
                            type="text"
                            className="input"
                            placeholder="Ask about cat breeds, care, or recommendations..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button className="btn btn-primary" onClick={handleSend} disabled={loading}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatBot;
