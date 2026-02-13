import { DUMMY_BLOG_POSTS } from '../../../lib/dummyData';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
    return DUMMY_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = DUMMY_BLOG_POSTS.find((p) => p.slug === slug);
    if (!post) return { title: 'Post Not Found' };
    return {
        title: `${post.title} — HappyPaws Blog`,
        description: post.excerpt,
    };
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    /* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */
    const post = DUMMY_BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <>
            <div className="page-header-v2">
                <div className="hero-bg-mesh">
                    <div className="hero-blob hero-blob-1"></div>
                    <div className="hero-blob hero-blob-2"></div>
                    <div className="hero-blob hero-blob-3"></div>
                </div>
                <div className="container">
                    <div className="hero-glass-card">
                        <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', marginBottom: 'var(--space-md)' }}>
                            <span className="badge badge-primary">{post.category}</span>
                            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>{post.readTime}</span>
                        </div>
                        <h1 className="text-gradient text-shine">{post.title}</h1>
                        <p style={{ marginTop: 'var(--space-md)' }}>
                            By {post.author} · {post.date}
                        </p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <article
                        style={{
                            fontSize: '1.05rem',
                            lineHeight: 1.8,
                            color: 'var(--text-secondary)',
                        }}
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />

                    <div style={{
                        marginTop: 'var(--space-3xl)',
                        paddingTop: 'var(--space-xl)',
                        borderTop: '1px solid var(--border)',
                        textAlign: 'center',
                    }}>
                        <Link href="/blog" className="btn btn-outline">
                            ← Back to Blog
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
