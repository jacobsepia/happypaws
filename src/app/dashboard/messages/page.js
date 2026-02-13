'use client';

import { useState } from 'react';
import AuthGuard from '../../../components/AuthGuard';
import { useAuth } from '../../../context/AuthContext';
import Link from 'next/link';

/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */
const DUMMY_CONVERSATIONS = [
    {
        id: 'conv-1',
        name: 'Sarah (Day Sitter)',
        lastMessage: 'Buddy is having a great time! Just had his afternoon walk.',
        time: '2:30 PM',
        unread: 2,
    },
    {
        id: 'conv-2',
        name: 'Mike (Night Sitter)',
        lastMessage: 'All pups are settled in for the night. Sleep well!',
        time: 'Yesterday',
        unread: 0,
    },
];

const DUMMY_MESSAGES = [
    { id: 1, text: 'How is Buddy doing today?', sent: true, time: '2:00 PM' },
    { id: 2, text: 'He\'s doing amazing! Playing with his new friends right now 🐕', sent: false, time: '2:15 PM' },
    { id: 3, text: 'That\'s wonderful! Did he eat his lunch?', sent: true, time: '2:20 PM' },
    { id: 4, text: 'Yes! He finished his lunch and had some treats too. He\'s such a good boy!', sent: false, time: '2:25 PM' },
    { id: 5, text: 'Buddy is having a great time! Just had his afternoon walk.', sent: false, time: '2:30 PM' },
];

export default function MessagesPage() {
    return (
        <AuthGuard>
            <MessagesContent />
        </AuthGuard>
    );
}

function MessagesContent() {
    const { user } = useAuth();
    const [activeConv, setActiveConv] = useState('conv-1');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState(DUMMY_MESSAGES);

    const handleSend = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setMessages([
            ...messages,
            {
                id: messages.length + 1,
                text: newMessage,
                sent: true,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
        ]);
        setNewMessage('');
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li>
                            <Link href="/dashboard">
                                <span style={{ fontSize: '1.2rem' }}>📊</span> Overview
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/bookings">
                                <span style={{ fontSize: '1.2rem' }}>📅</span> My Bookings
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/pets">
                                <span style={{ fontSize: '1.2rem' }}>🐕</span> My Pets
                            </Link>
                        </li>
                        <li>
                            <Link href="/dashboard/messages" className="active">
                                <span style={{ fontSize: '1.2rem' }}>💬</span> Messages
                            </Link>
                        </li>
                        <li style={{ marginTop: 'auto', paddingTop: 'var(--space-xl)' }}>
                            <button
                                onClick={async () => {
                                    try {
                                        const { signOutUser } = await import('../../../lib/auth');
                                        await signOutUser();
                                    } catch (err) {
                                        console.error('Sign out error:', err);
                                    }
                                }}
                                className="dashboard-sidebar-link-btn"
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-md)',
                                    padding: 'var(--space-md) var(--space-lg)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--primary)',
                                    fontWeight: '700',
                                    background: 'rgba(255, 107, 107, 0.05)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    textAlign: 'left'
                                }}
                            >
                                <span style={{ fontSize: '1.2rem' }}>🚪</span> Sign Out
                            </button>
                        </li>
                    </ul>
                </nav>
            </aside>

            <div className="dashboard-main" style={{ position: 'relative', overflow: 'hidden' }}>
                {/* Fixed Mesh Background Positioning */}
                <div className="hero-bg-mesh" style={{ opacity: 0.1, position: 'absolute', inset: 0, zIndex: 0 }}>
                    <div className="hero-blob hero-blob-1" style={{ top: '10%', left: '10%', width: '40%', height: '40%' }}></div>
                    <div className="hero-blob hero-blob-2" style={{ bottom: '10%', right: '10%', width: '40%', height: '40%' }}></div>
                </div>

                <div className="dashboard-header animate-fade-in" style={{ position: 'relative', zIndex: 1 }}>
                    <h1 className="text-gradient">Messages 💬</h1>
                    <p>Chat with your pet&apos;s caretakers</p>
                </div>

                <div className="chat-container">
                    {/* Conversations Sidebar */}
                    <div className="chat-sidebar">
                        <div className="chat-sidebar-header">
                            <h3>Conversations</h3>
                        </div>
                        {DUMMY_CONVERSATIONS.map((conv) => (
                            <div
                                key={conv.id}
                                className={`chat-conversation-item ${activeConv === conv.id ? 'active' : ''}`}
                                onClick={() => setActiveConv(conv.id)}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h4>{conv.name}</h4>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{conv.time}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <p>{conv.lastMessage}</p>
                                    {conv.unread > 0 && (
                                        <span style={{
                                            background: 'var(--primary)',
                                            color: 'white',
                                            borderRadius: '50%',
                                            width: '20px',
                                            height: '20px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '0.7rem',
                                            fontWeight: 700,
                                            flexShrink: 0,
                                        }}>
                                            {conv.unread}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chat Main */}
                    <div className="chat-main">
                        <div className="chat-header">
                            <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: 'var(--gradient-cool)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                            }}>
                                🧑
                            </div>
                            <div>
                                <h4 style={{ fontSize: '0.95rem' }}>
                                    {DUMMY_CONVERSATIONS.find((c) => c.id === activeConv)?.name}
                                </h4>
                                <p style={{ fontSize: '0.8rem', color: 'var(--success)' }}>● Online</p>
                            </div>
                        </div>

                        <div className="chat-messages">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`chat-message ${msg.sent ? 'sent' : 'received'}`}>
                                    <p>{msg.text}</p>
                                    <span style={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '4px', display: 'block' }}>
                                        {msg.time}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={handleSend} className="chat-input-area">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                            />
                            <button type="submit" className="btn btn-primary">
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
