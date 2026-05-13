import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type Step = {
  number: string;
  title: string;
  description: string;
  image: string;
};

const STEPS: Step[] = [
  {
    number: '01',
    title: 'Connect your WhatsApp',
    description:
      'Plug in your verified WhatsApp Business number in a few clicks — we handle the API setup end-to-end.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886753/Inbox_Image_eb2puw.png',
  },
  {
    number: '02',
    title: 'Setup your workspace',
    description:
      'Configure pipelines, team members, and automations to match exactly how you run your sales motion.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777887195/Pipeline_Image_schewm.png',
  },
  {
    number: '03',
    title: 'Start managing leads',
    description:
      'Capture leads from ads, manage every conversation, and drive revenue — all from one shared inbox.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886721/Leads_Image_qenydr.png',
  },
];

export default function HomeHowToGetIn() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollByCard = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const width = card?.offsetWidth ?? 380;
    el.scrollBy({ left: dir * (width + 24), behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          {/* Left: heading + nav */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary-700">
              Getting Started
            </span>
            <h2 className="mt-5 font-bold tracking-[-0.02em] text-gray-900 text-[40px] sm:text-[48px] lg:text-[56px] leading-[1.05]">
              How to <span className="text-primary-600">get in</span>
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-[1.6] text-gray-600">
              From signup to first revenue in minutes. Three simple steps to launch your FlashReply workspace.
            </p>
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous step"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white transition-colors hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={2.25} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next step"
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white transition-colors hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
              </button>
            </div>
          </div>

          {/* Right: scrollable cards */}
          <div
            ref={scrollerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none' }}
          >
            {STEPS.map((step) => (
              <div
                key={step.number}
                data-card
                className="snap-start shrink-0 w-[85%] sm:w-[55%] lg:w-[calc(50%-12px)] rounded-2xl border border-gray-200 bg-white p-5"
              >
                <div className="relative overflow-hidden rounded-xl bg-gray-50">
                  <span className="absolute left-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">
                    {step.number}
                  </span>
                  <img
                    src={step.image}
                    alt={step.title}
                    className="block w-full aspect-[5/4] object-cover"
                    draggable={false}
                  />
                </div>
                <h3 className="mt-5 text-[20px] font-bold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.5] text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
