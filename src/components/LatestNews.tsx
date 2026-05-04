import { ArrowRight, Image as ImageIcon } from 'lucide-react';

type Article = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
  image?: string;
};

const ARTICLES: Article[] = [
  {
    category: 'AI',
    date: 'May 2, 2026',
    readTime: '6 min read',
    title:
      'How AI sales agents are quietly rewriting WhatsApp commerce in 2026',
    excerpt:
      'Inside the shift from chatbots to closing-grade AI: what works, what flops, and what India’s top D2C brands are running right now.',
    href: '#article-1',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80',
  },
  {
    category: 'Playbook',
    date: 'Apr 24, 2026',
    readTime: '8 min read',
    title:
      '5 Click-to-WhatsApp ad templates that closed 3× more leads last quarter',
    excerpt:
      'Real ad copy, real CTRs, real ROAS — broken down by industry, language and intent. Steal them for your next Meta campaign.',
    href: '#article-2',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80',
  },
  {
    category: 'Engineering',
    date: 'Apr 12, 2026',
    readTime: '5 min read',
    title:
      'Inside FlashBot: training a sales AI to sell in Hindi, English & Telugu',
    excerpt:
      'How we built guardrails, mixed-language understanding and tone-of-voice control — so your AI never goes off-brand on a hot lead.',
    href: '#article-3',
    image:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&auto=format&fit=crop&q=80',
  },
];

export default function LatestNews() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-primary-600">
              Latest news
            </div>
            <h2 className="mt-3 max-w-2xl text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900 sm:text-[38px] lg:text-[44px]">
              What's new at FlashReply
            </h2>
          </div>
          <a
            href="#blog"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary-700 transition-all hover:gap-2.5 hover:text-primary-800"
          >
            Read all stories
            <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {ARTICLES.map((article) => (
            <ArticleCard key={article.href} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <a
      href={article.href}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06] transition-all hover:-translate-y-1 hover:shadow-[0_24px_60px_-25px_rgba(17,24,39,0.25)] hover:ring-primary/30"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-primary-50">
        {article.image ? (
          <img
            src={article.image}
            alt={article.title}
            className="block h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            {/* Decorative blobs */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-primary-200/40 blur-3xl"
            />
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-primary/15">
                <ImageIcon className="h-5 w-5 text-primary-600" strokeWidth={2} />
              </span>
              <div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary-700">
                Image Placeholder
              </div>
              <div className="mt-1 text-[12px] text-gray-500">Thumbnail goes here</div>
            </div>
          </div>
        )}

      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="text-[12px] font-medium text-gray-500">
          {article.date} <span className="mx-1.5 text-gray-300">·</span>{' '}
          {article.readTime}
        </div>
        <h3 className="mt-2 text-[18px] font-bold leading-[1.25] tracking-[-0.01em] text-gray-900 transition-colors group-hover:text-primary-700 sm:text-[19px]">
          {article.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-gray-600">
          {article.excerpt}
        </p>

        {/* Read more */}
        <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary-700 transition-all group-hover:gap-2.5">
          Read article
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.25} />
        </div>
      </div>
    </a>
  );
}
