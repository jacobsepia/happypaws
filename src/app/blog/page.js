import BlogCard from '../../components/BlogCard';
import { DUMMY_BLOG_POSTS } from '../../lib/dummyData';

export const metadata = {
    title: 'Blog — HappyPaws',
    description: 'Tips, advice, and updates for dog owners. Read our latest posts on dog care, training, nutrition, and more.',
};

export default function BlogPage() {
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
                        <h1 className="text-gradient text-shine">Our Blog 📝</h1>
                        <p>Tips, stories, and everything doggo</p>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    {/* 🐾 DUMMY CONTENT — DELETE BEFORE LAUNCH 🐾 */}
                    <div className="blog-grid stagger">
                        {DUMMY_BLOG_POSTS.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
