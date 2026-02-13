'use client';

import { useState } from 'react';
import AdminGuard from '../../../components/AdminGuard';
import Link from 'next/link';

/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */
const DUMMY_ADMIN_CONVERSATIONS = [
    {
        id: 'conv-1',
        userName: 'Sarah Mitchell',
        petName: 'Max',
        lastMessage: 'Thank you so much for the update!',
        time: '2:30 PM',
        unread: 1,
    },
    {
        id: 'conv-2',
        userName: 'James Rodriguez',
        petName: 'Bella & Luna',
        lastMessage: 'Can I extend the boarding by 2 more days?',
        time: '1:15 PM',
        unread: 1,
    },
    {
        id: 'conv-3',
        userName: 'Emily Chen',
        petName: 'Cooper',
        lastMessage: 'Cooper looks amazing! Thanks for the grooming pics.',
        time: 'Yesterday',
        unread: 0,
    },
];

const DUMMY_ADMIN_MESSAGES = {
    'conv-1': [
        { id: 1, text: 'Hi! How is Max doing today?', sent: false, time: '2:00 PM', sender: 'Sarah Mitchell' },
        { id: 2, text: 'Max is having a wonderful time! He made friends with a labradoodle today and they played fetch together in the yard. 🐕', sent: true, time: '2:15 PM', sender: 'Admin' },
        { id: 3, text: 'That\'s so sweet! Did he eat his special food?', sent: false, time: '2:20 PM', sender: 'Sarah Mitchell' },
        { id: 4, text: 'Yes, he ate all of it! No issues at all with digestion. He\'s a very good boy.', sent: true, time: '2:25 PM', sender: 'Admin' },
        { id: 5, text: 'Thank you so much for the update!', sent: false, time: '2:30 PM', sender: 'Sarah Mitchell' },
    ],
    'conv-2': [
        { id: 1, text: 'Hi, I was wondering if we could extend Bella and Luna\'s stay?', sent: false, time: '1:00 PM', sender: 'James Rodriguez' },
        { id: 2, text: 'Can I extend the boarding by 2 more days?', sent: false, time: '1:15 PM', sender: 'James Rodriguez' },
    ],
    'conv-3': [
        { id: 1, text: 'Cooper looks amazing! Thanks for the grooming pics.', sent: false, time: 'Yesterday', sender: 'Emily Chen' },
    ],
};

export default function AdminMessagesPage() {
    return (
        <AdminGuard>
            <AdminMessagesContent />
        </AdminGuard>
    );
}

function AdminMessagesContent() {
    const [activeConv, setActiveConv] = useState('conv-1');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState(DUMMY_ADMIN_MESSAGES);

    const currentMessages = messages[activeConv] || [];
    const activeConversation = DUMMY_ADMIN_CONVERSATIONS.find((c) => c.id === activeConv);

    const handleSend = (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        const updatedMessages = {
            ...messages,
            [activeConv]: [
                ...currentMessages,
                {
                    id: currentMessages.length + 1,
                    text: newMessage,
                    sent: true,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    sender: 'Admin',
                },
            ],
        };
        setMessages(updatedMessages);
        setNewMessage('');
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings">📅 Bookings</Link></li>
                        <li><Link href="/admin/availability">🚫 Availability</Link></li>
                        <li><Link href="/admin/blog">📝 Blog Posts</Link></li>
                        <li><Link href="/admin/gallery">📷 Gallery</Link></li>
                        <li><Link href="/admin/messages" className="active">💬 Messages</Link></li>
                    </ul>
                </nav>
            </aside>

            <main className="dashboard-main" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                {/* Background Decor */}
                <div className="hero-bg-mesh" style={{ opacity: 0.15 }}>
                    <div className="hero-blob blob-1"></div>
                    <div className="hero-blob blob-2 :hover:"></div>
                </div>

                <div className="dashboard-header" style={{ position: 'relative', zIndex: 1, marginBottom: 'var(--space-md)' }}>
                    <h1 className="text-gradient">Guest Messages 💬</h1>
                    <p>Direct communication with your HappyPaws family</p>
                </div>

                <div className="glass-card" style={{
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: '300px 1fr',
                    padding: 0,
                    overflow: 'hidden',
                    height: 'calc(100vh - 250px)',
                    position: 'relative',
                    zIndex: 1,
                    border: '1px solid var(--glass-border)',
                }}>
                    {/* Chat Sidebar */}
                    <div style={{
                        borderRight: '1px solid var(--glass-border)',
                        background: 'rgba(255, 255, 255, 0.2)',
                        overflowY: 'auto',
                    }}>
                        <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255, 255, 255, 0.3)' }}>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Conversations</h4>
                        </div>
                        {DUMMY_ADMIN_CONVERSATIONS.map((conv) => (
                            <div
                                key={conv.id}
                                onClick={() => setActiveConv(conv.id)}
                                style={{
                                    padding: 'var(--space-lg) var(--space-md)',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                                    background: activeConv === conv.id ? 'rgba(255, 107, 107, 0.1)' : 'transparent',
                                    transition: 'all 0.2s ease',
                                    position: 'relative',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text)' }}>{conv.userName}</span>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>{conv.time}</span>
                                </div>
                                <div style={{
                                    fontSize: '0.8rem',
                                    color: 'var(--text-secondary)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}>
                                    {conv.lastMessage}
                                </div>
                                {conv.unread > 0 && (
                                    <div style={{
                                        position: 'absolute',
                                        right: '12px',
                                        bottom: '12px',
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        background: 'var(--primary)',
                                    }}></div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Chat Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255, 255, 255, 0.1)' }}>
                        {/* Conversation Header */}
                        <div style={{
                            padding: 'var(--space-md) var(--space-xl)',
                            borderBottom: '1px solid var(--glass-border)',
                            background: 'rgba(255, 255, 255, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{activeConversation?.userName}</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>🐕 {activeConversation?.petName}</p>
                            </div>
                            <button className="btn btn-sm btn-ghost" style={{ fontSize: '0.8rem' }}>View Profile</button>
                        </div>

                        {/* Messages Area */}
                        <div style={{
                            flex: 1,
                            padding: 'var(--space-xl)',
                            overflowY: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-md)',
                        }}>
                            {currentMessages.map((msg) => (
                                <div
                                    key={msg.id}
                                    style={{
                                        alignSelf: msg.sent ? 'flex-end' : 'flex-start',
                                        maxWidth: '70%',
                                    }}
                                >
                                    {!msg.sent && (
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '4px', display: 'block', color: 'var(--text-secondary)' }}>
                                            {msg.sender}
                                        </span>
                                    )}
                                    <div style={{
                                        padding: 'var(--space-md) var(--space-lg)',
                                        borderRadius: 'var(--radius-md)',
                                        background: msg.sent ? 'var(--gradient-warm)' : 'rgba(255, 255, 255, 0.8)',
                                        color: msg.sent ? 'white' : 'var(--text)',
                                        boxShadow: 'var(--shadow-sm)',
                                        fontSize: '0.9rem',
                                        lineHeight: 1.5,
                                        border: msg.sent ? 'none' : '1px solid var(--glass-border)',
                                    }}>
                                        {msg.text}
                                    </div>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--text-light)',
                                        marginTop: '4px',
                                        textAlign: msg.sent ? 'right' : 'left',
                                    }}>
                                        {msg.time}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <form
                            onSubmit={handleSend}
                            style={{
                                padding: 'var(--space-lg)',
                                borderTop: '1px solid var(--glass-border)',
                                display: 'flex',
                                gap: 'var(--space-md)',
                                background: 'rgba(255, 255, 255, 0.4)',
                            }}
                        >
                            <input
                                type="text"
                                className="form-input"
                                placeholder={`Write a reply to ${activeConversation?.userName}...`}
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                style={{ borderRadius: '24px', paddingLeft: 'var(--space-lg)' }}
                            />
                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ borderRadius: '24px', padding: '0 var(--space-xl)', background: 'var(--gradient-warm)', border: 'none' }}
                            >
                                Send 🚀
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
}
