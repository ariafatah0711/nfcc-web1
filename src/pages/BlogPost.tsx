import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/content";

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-primary text-6xl mb-4">404</p>
          <p className="text-muted-foreground mb-6">Post not found.</p>
          <Link to="/blog" className="text-primary hover:underline font-mono text-sm">
            ← Back to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />

      <article className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> cd ../blog
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-mono text-muted-foreground">
              <span className="px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
                {post.category}
              </span>
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{post.date}</span>
              <span className="flex items-center gap-1"><User className="h-3 w-3" />{post.author}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground glow-text mb-10">
              {post.title}
            </h1>

            <div className="prose prose-invert prose-green max-w-none
              prose-headings:text-foreground prose-headings:font-bold
              prose-h2:border-b prose-h2:border-border prose-h2:pb-2 prose-h2:mt-10
              prose-code:text-primary prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono
              prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-lg
              prose-a:text-primary hover:prose-a:text-accent
              prose-blockquote:border-primary prose-blockquote:text-muted-foreground
              prose-table:border-border prose-th:border-border prose-td:border-border
              prose-strong:text-foreground
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
            </div>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
