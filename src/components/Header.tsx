import { useEffect, useRef, useState } from 'react';
import {
  Globe,
  ChevronDown,
  Target,
  Inbox,
  KanbanSquare,
  Workflow,
  Megaphone,
  CreditCard,
  Sparkles,
  ArrowRight,
  BarChart3,
  ShieldCheck,
  Layers,
  ShoppingBag,
  GraduationCap,
  Building2,
  HeartPulse,
  Plane,
  Flower2,
  Car,
  Landmark,
} from 'lucide-react';

const LOGO_URL =
  'https://res.cloudinary.com/dwqvduqyc/image/upload/v1776356237/FlashReply_Logo_hi0woj.png';

type Language = { code: string; label: string };

const LANGUAGES: Language[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'te', label: 'Telugu' },
];

type FeatureItem = {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
  href: string;
};

const FEATURES: FeatureItem[] = [
  {
    icon: Inbox,
    title: 'Team Inbox',
    description: 'Centralize WhatsApp chats across your team',
    href: '#inbox',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description: 'Visual no-code flows & drip follow-ups',
    href: '#automation',
  },
  {
    icon: Target,
    title: 'Lead Capture',
    description: 'Click-to-WhatsApp ads, QR & missed calls',
    href: '#lead-capture',
  },
  {
    icon: Megaphone,
    title: 'Broadcast Campaigns',
    description: 'Bulk WhatsApp with A/B testing',
    href: '#campaigns',
  },
  {
    icon: KanbanSquare,
    title: 'Sales Pipeline',
    description: 'Kanban stages with AI lead scoring',
    href: '#pipeline',
  },
  {
    icon: Sparkles,
    title: 'AI Sales Assistant',
    description: 'AI replies and lead qualification',
    href: '#ai',
  },
  {
    icon: CreditCard,
    title: 'Payments in Chat',
    description: 'Payment links & COD recovery',
    href: '#payments',
  },
  {
    icon: BarChart3,
    title: 'Analytics & ROI',
    description: 'Track ad-to-revenue attribution',
    href: '#analytics',
  },
  {
    icon: ShieldCheck,
    title: 'Data Security',
    description: 'Manage user and system access',
    href: '#security',
  },
];

const WHATSAPP_PILLS: { label: string; href: string }[] = [
  { label: 'AI agent for WhatsApp', href: '#ai-whatsapp' },
  { label: 'Click-to-WhatsApp Ads', href: '#ctwa' },
  { label: 'WhatsApp Chatbot', href: '#chatbot' },
  { label: 'Green Tick Verification', href: '#green-tick' },
  { label: 'Catalog Commerce', href: '#catalog' },
];

type ChannelItem = {
  glyph: React.ReactNode;
  title: string;
  description: string;
  href: string;
};

const INDUSTRIES: { icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; title: string; href: string }[] = [
  { icon: ShoppingBag, title: 'E-commerce & D2C', href: '#ecommerce' },
  { icon: Plane, title: 'Travel & Hospitality', href: '#travel' },
  { icon: Building2, title: 'Real Estate', href: '#real-estate' },
  { icon: GraduationCap, title: 'Education & Coaching', href: '#education' },
  { icon: Flower2, title: 'Beauty & Wellness', href: '#beauty' },
  { icon: HeartPulse, title: 'Healthcare & Clinics', href: '#healthcare' },
  { icon: Car, title: 'Automotive', href: '#automotive' },
  { icon: Landmark, title: 'Financial Services', href: '#fintech' },
];

const OTHER_CHANNELS: ChannelItem[] = [
  {
    glyph: <RazorpayGlyph className="h-6 w-6" />,
    title: 'Razorpay',
    description: 'Payment links + COD recovery in chat',
    href: '#razorpay',
  },
  {
    glyph: <MetaGlyph className="h-6 w-6" />,
    title: 'Meta Ads',
    description: 'Click-to-WhatsApp & Instagram lead ads',
    href: '#meta-ads',
  },
  {
    glyph: <ShoppingBag className="h-5 w-5 text-[#95bf47]" strokeWidth={2.25} />,
    title: 'Shopify',
    description: 'Sync orders into chat for fast support',
    href: '#shopify',
  },
];

export default function Header({ fullWidth = false }: { fullWidth?: boolean } = {}) {
  const [langOpen, setLangOpen] = useState(false);
  const [activeLang, setActiveLang] = useState<Language>(LANGUAGES[0]);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const industriesRef = useRef<HTMLDivElement>(null);
  const featuresCloseTimer = useRef<number | null>(null);
  const industriesCloseTimer = useRef<number | null>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (
        featuresRef.current &&
        !featuresRef.current.contains(e.target as Node)
      ) {
        setFeaturesOpen(false);
      }
      if (
        industriesRef.current &&
        !industriesRef.current.contains(e.target as Node)
      ) {
        setIndustriesOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const openFeatures = () => {
    if (featuresCloseTimer.current) {
      window.clearTimeout(featuresCloseTimer.current);
      featuresCloseTimer.current = null;
    }
    setIndustriesOpen(false);
    setFeaturesOpen(true);
  };

  const scheduleCloseFeatures = () => {
    if (featuresCloseTimer.current) window.clearTimeout(featuresCloseTimer.current);
    featuresCloseTimer.current = window.setTimeout(() => setFeaturesOpen(false), 120);
  };

  const openIndustries = () => {
    if (industriesCloseTimer.current) {
      window.clearTimeout(industriesCloseTimer.current);
      industriesCloseTimer.current = null;
    }
    setFeaturesOpen(false);
    setIndustriesOpen(true);
  };

  const scheduleCloseIndustries = () => {
    if (industriesCloseTimer.current) window.clearTimeout(industriesCloseTimer.current);
    industriesCloseTimer.current = window.setTimeout(() => setIndustriesOpen(false), 120);
  };

  return (
    <header className={`sticky top-0 z-50 w-full ${fullWidth ? 'bg-[#cafde8]' : 'bg-white border-b border-gray-100'}`}>
      <div className={`${fullWidth ? 'w-full px-10 lg:px-20' : 'mx-auto max-w-7xl px-6 lg:px-10'} flex h-20 items-center justify-between`}>
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-12">
          <a href="/" className="flex items-center">
            <img
              src={LOGO_URL}
              alt="FlashReply"
              className="h-8 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#resources"
              className="text-[15px] font-medium text-gray-900 hover:text-primary transition-colors"
            >
              Resources
            </a>

            {/* Features dropdown trigger */}
            <div
              className="relative"
              ref={featuresRef}
              onMouseEnter={openFeatures}
              onMouseLeave={scheduleCloseFeatures}
            >
              <div className={`rounded-full p-[1.5px] ${fullWidth ? 'bg-primary' : 'bg-gradient-to-r from-primary via-primary-300 to-[#6be3c6]'}`}>
                <button
                  type="button"
                  onClick={() => setFeaturesOpen((v) => !v)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[15px] font-medium text-gray-900 transition-colors hover:text-primary ${fullWidth ? 'bg-[#cafde8]' : 'bg-white'}`}
                  aria-haspopup="menu"
                  aria-expanded={featuresOpen}
                >
                  Features
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      featuresOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>

            {/* Industries dropdown trigger */}
            <div
              className="relative"
              ref={industriesRef}
              onMouseEnter={openIndustries}
              onMouseLeave={scheduleCloseIndustries}
            >
              <button
                type="button"
                onClick={() => setIndustriesOpen((v) => !v)}
                className="flex items-center gap-1 text-[15px] font-medium text-gray-900 hover:text-primary transition-colors"
                aria-haspopup="menu"
                aria-expanded={industriesOpen}
              >
                Industries
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    industriesOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>

              {industriesOpen && (
                <div
                  className="absolute left-0 top-full z-40 pt-3"
                  onMouseEnter={openIndustries}
                  onMouseLeave={scheduleCloseIndustries}
                >
                  <div className="w-[480px] overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(17,24,39,0.25)] ring-1 ring-black/5">
                    <SectionHeading>Industry Solutions</SectionHeading>
                    <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3.5">
                      {INDUSTRIES.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.title}>
                            <a
                              href={item.href}
                              className="group flex items-center gap-3 rounded-lg -mx-2 px-2 py-1.5 transition-colors hover:bg-gray-50"
                            >
                              <Icon
                                className="h-[18px] w-[18px] shrink-0 text-gray-700 group-hover:text-primary-600"
                                strokeWidth={2}
                              />
                              <span className="text-[14px] font-semibold text-gray-900 group-hover:text-primary-700">
                                {item.title}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#pricing"
              className="text-[15px] font-medium text-gray-900 hover:text-primary transition-colors"
            >
              Pricing
            </a>
          </nav>
        </div>

        {/* Right: Language + CTA */}
        <div className="flex items-center gap-5">
          {/* Language switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-md px-2 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <Globe className="h-5 w-5" strokeWidth={1.75} />
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  langOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-lg ring-1 ring-black/5"
              >
                {LANGUAGES.map((lang) => {
                  const isActive = lang.code === activeLang.code;
                  return (
                    <button
                      key={lang.code}
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveLang(lang);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center rounded-lg px-3 py-2.5 text-left text-[14px] font-medium transition-colors ${
                        isActive
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      {lang.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Divider */}
          <span className={`hidden sm:block h-6 w-px ${fullWidth ? 'bg-emerald-700/20' : 'bg-gray-200'}`} />

          {/* CTA */}
          <a
            href={fullWidth ? '#discovery-call' : '#waitlist'}
            className={`group inline-flex items-center gap-2 rounded-full transition-colors active:scale-[0.98] ${
              fullWidth
                ? 'border-2 border-gray-900 bg-transparent text-gray-900 hover:bg-gray-900 hover:text-white px-7 py-3 text-[16px] font-semibold'
                : 'bg-gradient-to-r from-[#fff475] via-[#b7f383] to-[#6be3c6] text-gray-900 px-5 py-2.5 text-[14px] font-semibold'
            }`}
          >
            Join the Waitlist
            {!fullWidth && (
              <Sparkles
                className="h-4 w-4 text-gray-900 transition-transform group-hover:rotate-12"
                strokeWidth={2.25}
              />
            )}
          </a>
        </div>
      </div>

      {/* Features mega-menu panel */}
      {featuresOpen && (
        <div
          className="absolute left-0 right-0 top-full z-40"
          onMouseEnter={openFeatures}
          onMouseLeave={scheduleCloseFeatures}
        >
          <div className={`${fullWidth ? 'w-full px-10 lg:px-20' : 'mx-auto max-w-7xl px-6 lg:px-10'}`}>
            <div className="mt-3 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_20px_60px_-20px_rgba(17,24,39,0.25)] ring-1 ring-black/5">
              <div className="grid grid-cols-1 gap-10 p-8 lg:grid-cols-[1.45fr_1.1fr_0.85fr]">
                {/* Column 1: Features */}
                <div>
                  <SectionHeading>Features</SectionHeading>
                  <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
                    {FEATURES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title}>
                          <a
                            href={item.href}
                            className="group flex items-start gap-3 rounded-lg -mx-2 px-2 py-1.5 transition-colors hover:bg-gray-50"
                          >
                            <Icon
                              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gray-700 group-hover:text-primary-600"
                              strokeWidth={2}
                            />
                            <span className="flex-1">
                              <span className="block text-[14px] font-semibold text-gray-900 group-hover:text-primary-700">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-[12.5px] leading-snug text-gray-500">
                                {item.description}
                              </span>
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Column 2: Channels & Integrations */}
                <div>
                  <SectionHeading>Channels &amp; Integrations</SectionHeading>

                  {/* WhatsApp main */}
                  <div className="mt-5 flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                      <WhatsAppGlyph className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <a
                        href="#whatsapp-api"
                        className="block text-[14px] font-semibold text-gray-900 hover:text-primary-700"
                      >
                        WhatsApp Business API
                      </a>
                      <div className="mt-0.5 text-[12.5px] leading-snug text-gray-500">
                        FlashReply is an official WhatsApp Business Solution Provider
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {WHATSAPP_PILLS.map((p) => (
                          <a
                            key={p.label}
                            href={p.href}
                            className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11.5px] font-semibold text-white transition-colors hover:bg-primary-600"
                          >
                            {p.label}
                            <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Other channels */}
                  <ul className="mt-5 space-y-4">
                    {OTHER_CHANNELS.map((c) => (
                      <li key={c.title}>
                        <a
                          href={c.href}
                          className="group flex items-start gap-3 rounded-lg -mx-2 px-2 py-1 transition-colors hover:bg-gray-50"
                        >
                          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center">
                            {c.glyph}
                          </span>
                          <span className="flex-1">
                            <span className="block text-[14px] font-semibold text-gray-900 group-hover:text-primary-700">
                              {c.title}
                            </span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-gray-500">
                              {c.description}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>

                  {/* Explore more */}
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2 text-[13.5px] font-semibold text-gray-900">
                      <Layers className="h-4 w-4 text-gray-700" strokeWidth={2.25} />
                      Explore more integrations
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <ChannelDot bg="bg-black"><TikTokGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-gradient-to-tr from-[#fdcb52] via-[#e91e63] to-[#7c1fff]"><InstagramGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-[#0866ff]"><FacebookGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-[#229ED9]"><TelegramGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-[#7e3ff2]"><ViberGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-[#06c755]"><LineGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                      <ChannelDot bg="bg-[#ea4335]"><GmailGlyph className="h-3.5 w-3.5 text-white" /></ChannelDot>
                    </div>
                  </div>
                </div>

                {/* Column 3: Platform Overview card */}
                <a
                  href="#tour"
                  className={`group relative flex flex-col overflow-hidden rounded-2xl p-6 text-white transition-shadow hover:shadow-xl ${fullWidth ? 'bg-primary-700' : 'bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500'}`}
                >
                  <SectionHeading tone="onPrimary">Platform Overview</SectionHeading>

                  {/* preview image */}
                  <div className="mt-5 overflow-hidden rounded-xl bg-white/10 p-2 ring-1 ring-white/15">
                    <img
                      src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777886721/Leads_Image_qenydr.png"
                      alt="FlashReply dashboard"
                      className="block w-full rounded-lg"
                      draggable={false}
                    />
                  </div>

                  <p className="mt-5 text-[13.5px] leading-relaxed text-primary-50/90">
                    Explore our industry-specific interactive demos.
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white transition-all group-hover:gap-2.5">
                    <span className="underline-offset-4 group-hover:underline">
                      Take a Product Tour
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* --------------------------- Mega-menu helpers --------------------------- */

function SectionHeading({
  children,
  tone = 'onLight',
}: {
  children: React.ReactNode;
  tone?: 'onLight' | 'onPrimary';
}) {
  return (
    <div>
      <h3
        className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
          tone === 'onPrimary' ? 'text-primary-100' : 'text-primary-600'
        }`}
      >
        {children}
      </h3>
      <div
        className={`mt-3 h-px w-full ${
          tone === 'onPrimary'
            ? 'bg-white/30'
            : 'bg-gradient-to-r from-primary-300 via-primary-200 to-transparent'
        }`}
      />
    </div>
  );
}

function ChannelDot({
  children,
  bg,
}: {
  children: React.ReactNode;
  bg: string;
}) {
  return (
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full ${bg}`}
    >
      {children}
    </span>
  );
}

/* --------------------------- Brand glyphs --------------------------- */

function WhatsAppGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19.11 4.91A10 10 0 0 0 4.06 18.2L3 22l3.9-1.02a10 10 0 0 0 12.2-15.07ZM12 20.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.31.6.62-2.26-.2-.32A8.2 8.2 0 1 1 12 20.2Zm4.5-6.13c-.25-.13-1.45-.72-1.68-.8-.22-.08-.38-.12-.55.12-.16.25-.63.8-.77.97-.14.17-.28.18-.53.06a6.73 6.73 0 0 1-3.35-2.93c-.25-.43.25-.4.73-1.32.08-.17.04-.32-.02-.44-.06-.13-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42l-.47-.01a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.06s.88 2.39 1 2.56c.12.17 1.72 2.62 4.17 3.67.58.25 1.04.4 1.4.51.58.18 1.11.16 1.53.1.47-.07 1.45-.6 1.65-1.17.2-.58.2-1.08.14-1.18-.06-.1-.22-.15-.46-.27Z" />
    </svg>
  );
}

function MetaGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M3.5 13.5c0-4.14 2.47-7 5.45-7 1.98 0 3.42 1.25 4.72 3.43.87-1.3 2.02-2.43 3.68-2.43 2.54 0 4.15 2.47 4.15 6.3 0 3.4-1.3 5.7-3.55 5.7-2 0-3.05-1.47-4.72-4.3-1.27 2-2.33 3.2-4.1 3.2-2.6 0-5.63-2.3-5.63-4.9Zm14.43 1.9c1.07 0 1.62-1.2 1.62-2.93 0-2.37-.9-3.87-2.17-3.87-1.2 0-1.97 1.05-3.2 3 1.35 2.2 2.17 3.8 3.75 3.8Zm-10-.06c1.13 0 1.83-.9 3.1-3.02-1.18-2.05-2.1-3.28-3.35-3.28-1.5 0-2.72 1.77-2.72 4.15 0 1.47.65 2.15 1.97 2.15Z"
        fill="#0866ff"
      />
    </svg>
  );
}

function RazorpayGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#3395ff" aria-hidden>
      <path d="M14.5 2 7 12.4l1.7-6.3L4 8 2 22l9-13-1.5 6 5-4Z" />
    </svg>
  );
}

function InstagramGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
    </svg>
  );
}

function FacebookGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.3c0-.84.23-1.41 1.43-1.41h1.52V5.27c-.26-.04-1.16-.12-2.21-.12-2.18 0-3.67 1.33-3.67 3.78v2.17H8.2V14h2.37v7h2.93Z" />
    </svg>
  );
}

function TelegramGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="m21.5 4-3 15.5c-.2.9-.83 1.13-1.7.7l-4.7-3.46-2.27 2.18c-.25.25-.46.46-.95.46l.34-4.83 8.78-7.93c.38-.34-.08-.53-.59-.19L6.55 12.27 1.85 10.8c-1.02-.31-1.04-1.02.21-1.51L20.18 2.7c.85-.31 1.6.21 1.32 1.3Z" />
    </svg>
  );
}

function ViberGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2C7 2 3 5.7 3 10.7c0 2.5 1.1 4.7 2.9 6.2l-.7 3.6 3.7-1.2c1 .3 2 .4 3 .4 5 0 9-3.7 9-8.7C21 5.7 17 2 12 2Zm5.4 11.6c-.2.5-.9 1-1.5 1.1-.4.1-.9.1-1.4-.1-.3-.1-.7-.2-1.2-.5-2.1-.9-3.5-3-3.6-3.2-.1-.1-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.2.1.4 0 .5l-.2.3-.3.3-.2.2c-.1.1-.2.2-.1.4.1.2.5.8 1.1 1.3.7.6 1.3.8 1.5.9.2.1.3.1.4-.1l.5-.6c.1-.2.3-.1.5-.1l1.3.6c.2.1.3.2.4.3 0 .1 0 .6-.2 1.1Z" />
    </svg>
  );
}

function LineGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.6 7.2 8.5 7.9.3.1.7.2.8.5.1.2.1.6 0 .9l-.1.7c0 .2-.2.8.7.4 1-.4 5.2-3.1 7.1-5.3C20.3 14.8 22 13.1 22 11c0-4.4-4.5-8-10-8Zm-3.5 9.7H6.7c-.2 0-.3-.1-.3-.3V8.7c0-.2.1-.3.3-.3h.3c.2 0 .3.1.3.3V12h1.2c.2 0 .3.1.3.3v.2c0 .1-.1.2-.3.2Zm1.6-.3c0 .2-.1.3-.3.3h-.3c-.2 0-.3-.1-.3-.3V8.7c0-.2.1-.3.3-.3h.3c.2 0 .3.1.3.3v3.7Zm4.6 0c0 .1-.1.3-.2.3h-.3c-.1 0-.2 0-.2-.1l-1.7-2.3v2.1c0 .2-.1.3-.3.3h-.3c-.2 0-.3-.1-.3-.3V8.7c0-.2.1-.3.3-.3h.4c.1 0 .2 0 .2.1l1.7 2.3V8.7c0-.2.1-.3.3-.3h.3c.2 0 .3.1.3.3v3.7Zm3.1-2.4c.2 0 .3.1.3.3v.2c0 .2-.1.3-.3.3h-1.2v.7h1.2c.2 0 .3.1.3.3v.2c0 .2-.1.3-.3.3h-1.8c-.2 0-.3-.1-.3-.3V8.7c0-.2.1-.3.3-.3h1.8c.2 0 .3.1.3.3v.2c0 .2-.1.3-.3.3h-1.2V10h1.2Z" />
    </svg>
  );
}

function GmailGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4 6h16c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8c0-1.1.9-2 2-2Zm.5 2L12 13l7.5-5h-15ZM20 17V9.4l-8 5.4-8-5.4V17h16Z" />
    </svg>
  );
}

function TikTokGlyph({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16 3a5 5 0 0 0 5 5v3.1a8 8 0 0 1-5-1.7v6.4a6 6 0 1 1-6-6c.34 0 .67.03 1 .1v3.2a3 3 0 1 0 2 2.83V3h3Z" />
    </svg>
  );
}
