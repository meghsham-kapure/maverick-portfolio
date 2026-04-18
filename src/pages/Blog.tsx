import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { POSTS, TAGS } from "@/constants/blog";
import { cn } from "@/lib/utils";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const Blog = () => {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return POSTS.filter((p) => {
      const matchesQuery = (p.title + p.excerpt).toLowerCase().includes(query.toLowerCase());
      const matchesTag = !activeTag || p.category === activeTag;
      return matchesQuery && matchesTag;
    });
  }, [query, activeTag]);

  return (
    <PageShell>
      <SectionHeader eyebrow="Blog" title="THOUGHTS, SYSTEMS & ENGINEERING NOTES" />

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles..."
        className="w-full px-5 py-4 rounded-2xl bg-card/60 border border-border/60 focus:border-accent/60 focus:outline-none transition-colors font-mono text-sm"
      />

      <div className="mt-6 flex items-center gap-2 flex-wrap">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={cn(
              "tag-chip transition-all",
              activeTag === tag && "bg-accent/30 border-accent"
            )}
          >
            {tag}
          </button>
        ))}
        {(activeTag || query) && (
          <button
            onClick={() => {
              setActiveTag(null);
              setQuery("");
            }}
            className="ml-auto text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        )}
      </div>

      <motion.div
        variants={stagger(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {filtered.map((post) => (
          <motion.article
            key={post.slug}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="info-card flex flex-col"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{post.date}</span>
              <span className="tag-chip">{post.category}</span>
            </div>
            <h3 className="text-lg font-bold mb-3">{post.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-mono flex-1">{post.excerpt}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-2 text-accent text-sm font-mono">
              Read <i className="bi bi-arrow-right" />
            </a>
          </motion.article>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="mt-20 text-center text-muted-foreground">No articles match your search.</div>
      )}
    </PageShell>
  );
};

export default Blog;
