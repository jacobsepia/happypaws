import Link from 'next/link';

export default function BlogCard({ post }) {
    const emojiMap = {
        'Tips & Advice': '💡',
        'Dog Behavior': '🧠',
        'Health & Nutrition': '🥗',
        'Training': '🎾',
    };

    return (
        <Link href={`/blog/${post.slug}`} className="blog-card">
            <div className="blog-card-image" style={{ background: `linear-gradient(135deg, #${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}40, #${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}40)` }}>
                <span>{emojiMap[post.category] || '📝'}</span>
            </div>
            <div className="blog-card-content">
                <div className="blog-card-meta">
                    <span className="badge badge-primary">{post.category}</span>
                    <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-card-footer">
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>By {post.author}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{post.date}</span>
                </div>
            </div>
        </Link>
    );
}
