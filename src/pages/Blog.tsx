import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import ScrollProgress from "@/components/ScrollProgress";
import { blogPosts, type BlogPost } from "@/lib/content";

const categories = ["All", "Beginner", "CTF Writeups", "Tools", "Cybersecurity News"] as const;

const categoryColors: Record<string, string> = {
  Beginner: "text-primary border-primary/30 bg-primary/10",
  "CTF Writeups": "text-accent border-accent/30 bg-accent/10",
  Tools: "text-secondary border-secondary/30 bg-secondary/10",
  "Cybersecurity News": "text-destructive border-destructive/30 bg-destructive/10",
};

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixRain />
      <ScrollProgress />
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <p className="font-mono text-primary text-sm mb-2">~/blog</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground glow-text mb-3">
              Cyber<span className="text-primary">Blog</span>
            </h1>
            <p className="text-muted-foreground max-w-xl text-sm">
              Writeups, tutorials, tools, and the latest cybersecurity news from our community.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full border font-mono text-xs transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_14px_hsl(var(--primary)/0.4)]"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Posts Grid — 1 / 2 / 3 cols */}
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((post, i) => (
                <BlogCard key={post.slug} post={post} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground font-mono text-sm mt-16">
              No posts found in this category.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

const BlogCard = ({ post, index }: { post: BlogPost; index: number }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.35, delay: index * 0.06 }}
  >
    <Link
      to={`/blog/${post.slug}`}
      className="group relative flex flex-col h-full border border-border rounded-xl bg-card/60 backdrop-blur-sm overflow-hidden
        transition-all duration-300
        hover:border-primary/50
        hover:shadow-[0_0_24px_hsl(var(--primary)/0.15),0_0_60px_hsl(var(--primary)/0.06)]
        hover:-translate-y-1"
    >
      {/* Top accent bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent group-hover:via-primary/80 transition-all duration-500" />

      <div className="flex flex-col flex-1 p-5">
        {/* Meta row */}
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-medium uppercase tracking-wider ${
              categoryColors[post.category] ?? ""
            }`}
          >
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
            <Calendar className="h-3 w-3" />
            {post.date}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-base font-bold text-foreground leading-snug mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-1">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono">
            <User className="h-3 w-3" />
            {post.author}
          </span>
          <span className="text-primary text-xs font-mono flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
            Read <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default Blog;
