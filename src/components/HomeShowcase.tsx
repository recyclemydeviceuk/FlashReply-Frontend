import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

type Block = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
};

const BLOCKS: Block[] = [
  {
    eyebrow: 'WHATSAPP-FIRST CRM',
    title: 'Grow your sales on WhatsApp',
    description:
      'Capture leads from ads, talk to prospects in real time, and close more deals — all from a single WhatsApp inbox your whole team can run together.',
    ctaLabel: 'Join the Waitlist',
    ctaHref: '#discovery-call',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886753/Inbox_Image_eb2puw.png',
    imageAlt: 'FlashReply WhatsApp inbox',
  },
  {
    eyebrow: 'ALL-IN-ONE PLATFORM',
    title: 'Built to scale with your team',
    description:
      'Kanban pipelines, drip follow-ups, in-chat payments, and ad-to-revenue analytics — everything your team needs to grow, in one platform.',
    ctaLabel: 'Join the Waitlist',
    ctaHref: '#discovery-call',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777887195/Pipeline_Image_schewm.png',
    imageAlt: 'FlashReply sales pipeline',
  },
  {
    eyebrow: 'AI-FIRST CRM',
    title: 'Accelerate with FlashBot AI',
    description:
      'FlashBot qualifies leads, suggests next steps, and drafts personalized replies — your team focuses only on the highest-value conversations.',
    ctaLabel: 'Join the Waitlist',
    ctaHref: '#discovery-call',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777887371/ChatGPT_Image_May_4_2026_03_06_05_PM_kgefwu.png',
    imageAlt: 'FlashReply AI assistant',
  },
];

const ROW_BG = ['#cafde8', '#ffffff', '#cafde8'];

export default function HomeShowcase() {
  return (
    <section>
      {BLOCKS.map((block, i) => (
        <div key={block.title} style={{ backgroundColor: ROW_BG[i] }} className="py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
            <ShowcaseRow block={block} index={i} />
          </div>
        </div>
      ))}
    </section>
  );
}

function ShowcaseRow({ block, index }: { block: Block; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [parallax, setParallax] = useState(0);
  const reversed = index % 2 === 1;

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // Progress from -0.5 (row above viewport center) to +0.5 (below)
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        setParallax(-progress * 40); // image drifts opposite to scroll, ±20px
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      ref={rowRef}
      className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
    >
      {/* Image */}
      <div
        className={`relative transition-opacity duration-700 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
        style={{ transform: `translate3d(0, ${parallax}px, 0)` }}
      >
        <div className="overflow-hidden rounded-2xl bg-white border border-black/5">
          <img
            src={block.image}
            alt={block.imageAlt}
            className="block w-full h-auto"
            draggable={false}
          />
        </div>
      </div>

      {/* Text */}
      <div
        className={`transition-all duration-700 delay-150 ease-out ${
          visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6'
        } ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-primary-700">
          {block.eyebrow}
        </p>
        <h2 className="mt-4 font-bold tracking-[-0.02em] text-primary-900 text-[36px] leading-[1.08] sm:text-[44px] lg:text-[56px]">
          {block.title}
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-[1.6] text-gray-700">
          {block.description}
        </p>
        <a
          href={block.ctaHref}
          className="group mt-7 inline-flex items-center gap-2 text-[15px] font-bold text-primary-800 underline-offset-4 hover:underline"
        >
          {block.ctaLabel}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            strokeWidth={2.5}
          />
        </a>
      </div>
    </div>
  );
}
