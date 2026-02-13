'use client';

import { useState } from 'react';
import AdminGuard from '../../../components/AdminGuard';
import { DUMMY_BLOG_POSTS } from '../../../lib/dummyData';
import Link from 'next/link';

export default function AdminBlogPage() {
    return (
        <AdminGuard>
            <AdminBlogContent />
        </AdminGuard>
    );
}

function AdminBlogContent() {
    const [posts, setPosts] = useState(DUMMY_BLOG_POSTS);
    const [editing, setEditing] = useState(null);
    const [newPost, setNewPost] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        author: '',
        category: 'Tips & Advice',
    });

    const handleDelete = (postId) => {
        if (confirm('Are you sure you want to delete this post?')) {
            setPosts(posts.filter((p) => p.id !== postId));
        }
    };

    const handleCreate = (e) => {
        e.preventDefault();
        const post = {
            ...newPost,
            id: `blog-${Date.now()}`,
            slug: newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            date: new Date().toISOString().split('T')[0],
            readTime: '3 min read',
            image: '/blog/new-post.jpg',
        };
        setPosts([post, ...posts]);
        setNewPost({ title: '', slug: '', excerpt: '', content: '', author: '', category: 'Tips & Advice' });
        setEditing(null);
    };

    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar" style={{ paddingTop: 'var(--space-md)' }}>
                <nav>
                    <ul className="dashboard-sidebar-nav">
                        <li><Link href="/admin">📊 Dashboard</Link></li>
                        <li><Link href="/admin/bookings">📅 Bookings</Link></li>
                        <li><Link href="/admin/availability">🚫 Availability</Link></li>
                        <li><Link href="/admin/blog" className="active">📝 Blog Posts</Link></li>
                        <li><Link href="/admin/gallery">📷 Gallery</Link></li>
                        <li><Link href="/admin/messages">💬 Messages</Link></li>
                    </ul>
                </nav>
            </aside>

            <main className="dashboard-main" style={{ position: 'relative' }}>
                {/* Background Decor */}
                <div className="hero-bg-mesh" style={{ opacity: 0.15 }}>
                    <div className="hero-blob blob-1"></div>
                    <div className="hero-blob blob-2"></div>
                </div>

                <div className="dashboard-header" style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--space-md)'
                }}>
                    <div>
                        <h1 className="text-gradient">Manage Blog Posts 📝</h1>
                        <p>Create, edit, and curate HappyPaws stories</p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => setEditing(editing === 'new' ? null : 'new')}
                        style={{ background: 'var(--gradient-warm)', border: 'none', boxShadow: 'var(--shadow-warm)' }}
                    >
                        {editing === 'new' ? 'Cancel' : '+ New Blog Post'}
                    </button>
                </div>

                {/* Create New Post Form */}
                {editing === 'new' && (
                    <div className="glass-card animate-fade-in" style={{ marginBottom: 'var(--space-xl)', position: 'relative', zIndex: 1 }}>
                        <h3 className="text-gradient" style={{ marginBottom: 'var(--space-lg)' }}>Create New Post</h3>
                        <form onSubmit={handleCreate}>
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Post title"
                                    value={newPost.title}
                                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                                <div className="form-group">
                                    <label>Author</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="Author name"
                                        value={newPost.author}
                                        onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        className="form-input"
                                        value={newPost.category}
                                        onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                                    >
                                        <option>Tips & Advice</option>
                                        <option>Dog Behavior</option>
                                        <option>Health & Nutrition</option>
                                        <option>Training</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Excerpt</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Short description..."
                                    value={newPost.excerpt}
                                    onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Content (HTML)</label>
                                <textarea
                                    className="form-input"
                                    placeholder="<h2>Your Content</h2><p>Write your blog post here...</p>"
                                    value={newPost.content}
                                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                    style={{ minHeight: '200px' }}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ background: 'var(--gradient-warm)', border: 'none' }}>
                                Publish Post ✨
                            </button>
                        </form>
                    </div>
                )}

                {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                <div className="glass-card" style={{ position: 'relative', zIndex: 1, padding: 0, overflow: 'hidden' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((post) => (
                                <tr key={post.id}>
                                    <td>
                                        <div style={{ fontWeight: 700, color: 'var(--text)' }}>{post.title}</div>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '2px' }}>
                                            /{post.slug}
                                        </p>
                                    </td>
                                    <td>{post.author}</td>
                                    <td><span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{post.category}</span></td>
                                    <td style={{ fontSize: '0.85rem' }}>{post.date}</td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
                                            <Link href={`/blog/${post.slug}`} className="btn btn-sm btn-outline" style={{ fontSize: '0.75rem' }}>
                                                View
                                            </Link>
                                            <button
                                                className="btn btn-sm btn-outline"
                                                style={{ color: 'var(--error)', borderColor: 'var(--error)', fontSize: '0.75rem' }}
                                                onClick={() => handleDelete(post.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
