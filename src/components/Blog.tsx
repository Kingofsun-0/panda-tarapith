import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { site, type BlogPost } from "../config/site";

function BlogEntry({ post }: { post: BlogPost }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border-b border-brand-line last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-4 py-5 text-left transition hover:text-brand-red"
      >
        <span>
          <span className="block font-serif text-xl font-semibold text-ink sm:text-2xl">{post.title}</span>
          <span className="mt-1 block text-sm text-muted">{post.summary}</span>
        </span>
        <ChevronDown
          size={22}
          className={`mt-1 shrink-0 text-brand-red transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="space-y-4 border-l-4 border-brand-red bg-brand-blush px-5 py-5 text-base leading-relaxed text-ink sm:px-6">
            {post.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="scroll-mt-20 bg-brand-blush/40 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">Blog & Stories</h2>
        <p className="mt-3 text-center text-muted">Open an article to read it, and close it when you're done.</p>
        <div className="mt-10 rounded-2xl border border-brand-line bg-white px-5 sm:px-8">
          {site.blogPosts.map((post) => (
            <BlogEntry key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
