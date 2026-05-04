import { useEffect, useState } from 'react';
import {
  MessageCircle,
  Inbox,
  KanbanSquare,
  Megaphone,
} from 'lucide-react';

type TabKey = 'crm' | 'inbox' | 'pipeline' | 'campaigns';

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { key: 'crm', label: 'CRM', icon: MessageCircle },
  { key: 'inbox', label: 'Inbox', icon: Inbox },
  { key: 'pipeline', label: 'Pipeline', icon: KanbanSquare },
  { key: 'campaigns', label: 'Campaigns', icon: Megaphone },
];

const TAB_IMAGES: Record<TabKey, string> = {
  crm: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886721/Leads_Image_qenydr.png',
  inbox: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886753/Inbox_Image_eb2puw.png',
  pipeline: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777887195/Pipeline_Image_schewm.png',
  campaigns: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777887371/ChatGPT_Image_May_4_2026_03_06_05_PM_kgefwu.png',
};

const TAB_DURATION_MS = 6000;

export default function Hero() {
  const [tab, setTab] = useState<TabKey>('crm');

  useEffect(() => {
    const id = window.setTimeout(() => {
      const idx = TABS.findIndex((t) => t.key === tab);
      setTab(TABS[(idx + 1) % TABS.length].key);
    }, TAB_DURATION_MS);
    return () => window.clearTimeout(id);
  }, [tab]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/60 via-primary-50/30 to-white">
      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,24,39,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,24,39,0.22) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 95% 80% at 50% 40%, #000 65%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 95% 80% at 50% 40%, #000 65%, transparent 100%)',
        }}
        aria-hidden
      />

<div className="relative mx-auto max-w-7xl px-6 pt-14 pb-24 lg:px-10 lg:pt-20">
        {/* Top channel connections image */}
        <div className="flex items-center justify-center">
          <img
            src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777888569/Meta_Business_Partned-removebg-preview_zp0shg.png"
            alt="FlashReply connections — WhatsApp, Meta Ads, Instagram, Razorpay, AI"
            className="h-14 w-auto select-none object-contain sm:h-16"
            draggable={false}
          />
        </div>

        {/* Headline */}
        <h1 className="mt-4 text-center font-bold tracking-[-0.03em] text-gray-900 text-[36px] leading-[1] sm:text-[56px] lg:text-[80px] xl:text-[96px]">
          <span className="bg-gradient-to-r from-primary-600 via-primary to-[#6be3c6] bg-clip-text text-transparent">
            CRM
          </span>{' '}
          That
          <br />
          Closes{' '}
          <span className="relative inline-block">
            <span className="relative z-10">Leads</span>
            <svg
              aria-hidden
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 right-0 -bottom-[0.12em] h-[0.28em] w-full"
            >
              <defs>
                <linearGradient id="leadsUnderline" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#027a48" />
                  <stop offset="50%" stopColor="#35c96b" />
                  <stop offset="100%" stopColor="#6be3c6" />
                </linearGradient>
              </defs>
              <path
                d="M4 16 C 80 4, 220 4, 296 16"
                fill="none"
                stroke="url(#leadsUnderline)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[17px] leading-relaxed text-gray-600 sm:text-[19px] whitespace-nowrap">
          We turn every WhatsApp chat into revenue.
        </p>


        {/* Tabs */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  className={`relative inline-flex items-center gap-2 pb-3 text-[15px] font-medium transition-colors ${
                    active ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] ${
                      active ? 'text-gray-900' : 'text-gray-400'
                    }`}
                    strokeWidth={2}
                  />
                  {label}
                  <span className="absolute inset-x-0 -bottom-px h-[2.5px] overflow-hidden rounded-full bg-gray-200/70">
                    {active && (
                      <span
                        key={key}
                        className="block h-full origin-left rounded-full bg-gray-900 animate-tabProgress will-change-transform"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product preview */}
        <div className="mt-10">
          <div className="relative mx-auto max-w-5xl">
            {/* glow */}
            <div
              className="absolute -inset-x-10 -inset-y-6 -z-10 rounded-[40px] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-2xl"
              aria-hidden
            />
            <div className="grid overflow-hidden rounded-[20px] border border-gray-200 bg-white shadow-[0_30px_80px_-30px_rgba(17,24,39,0.35)]">
              {TABS.map(({ key, label }) => {
                const active = tab === key;
                return (
                  <img
                    key={key}
                    src={TAB_IMAGES[key]}
                    alt={`${label} preview`}
                    className={`col-start-1 row-start-1 block h-auto w-full select-none transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      active
                        ? 'opacity-100 scale-100 blur-0'
                        : 'opacity-0 scale-[1.015] blur-[2px]'
                    }`}
                    draggable={false}
                  />
                );
              })}
            </div>

            {/* Floating FlashBot — peeks out of the bottom-right of the preview */}
            <div className="pointer-events-none absolute bottom-0 right-0 z-20 hidden w-36 translate-x-8 translate-y-6 md:block lg:w-44 lg:translate-x-10 lg:translate-y-8 xl:w-52 xl:translate-x-14 xl:translate-y-10">
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777900583/Flashbot_gfef74.png"
                alt="FlashBot"
                className="block w-full select-none object-contain drop-shadow-[0_20px_30px_rgba(17,24,39,0.25)] animate-floatBot will-change-transform"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
