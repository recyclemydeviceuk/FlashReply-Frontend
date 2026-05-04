import {
  Sparkles,
  Linkedin,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
} from 'lucide-react';

const LOGO_URL =
  'https://res.cloudinary.com/dwqvduqyc/image/upload/v1776356237/FlashReply_Logo_hi0woj.png';

type LinkItem = { label: string; href: string };

const FEATURE_LINKS: LinkItem[] = [
  { label: 'Team Inbox', href: '#inbox' },
  { label: 'Workflow Automation', href: '#automation' },
  { label: 'Lead Capture', href: '#lead-capture' },
  { label: 'Broadcast Campaigns', href: '#campaigns' },
  { label: 'Sales Pipeline', href: '#pipeline' },
  { label: 'AI Sales Assistant', href: '#ai' },
  { label: 'Payments in Chat', href: '#payments' },
  { label: 'Analytics & ROI', href: '#analytics' },
  { label: 'Data Security', href: '#security' },
];

const INDUSTRY_LINKS: LinkItem[] = [
  { label: 'E-commerce & D2C', href: '#ecommerce' },
  { label: 'Travel & Hospitality', href: '#travel' },
  { label: 'Real Estate', href: '#real-estate' },
  { label: 'Education & Coaching', href: '#education' },
  { label: 'Beauty & Wellness', href: '#beauty' },
  { label: 'Healthcare & Clinics', href: '#healthcare' },
  { label: 'Automotive', href: '#automotive' },
  { label: 'Financial Services', href: '#fintech' },
];

const CHANNEL_LINKS: LinkItem[] = [
  { label: 'WhatsApp Business API', href: '#whatsapp-api' },
  { label: 'AI agent for WhatsApp', href: '#ai-whatsapp' },
  { label: 'Click-to-WhatsApp Ads', href: '#ctwa' },
  { label: 'WhatsApp Chatbot', href: '#chatbot' },
  { label: 'Green Tick Verification', href: '#green-tick' },
  { label: 'Catalog Commerce', href: '#catalog' },
  { label: 'Razorpay', href: '#razorpay' },
  { label: 'Meta Ads', href: '#meta-ads' },
  { label: 'Shopify', href: '#shopify' },
];

const QUICK_LINKS: LinkItem[] = [
  { label: 'Resources', href: '#resources' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-gray-400">
      {/* Curvy top divider — white wave at the top, fades into dark footer below */}
      <svg
        aria-hidden
        className="block h-16 w-full sm:h-20 lg:h-24"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 L0,40 C360,110 1080,-10 1440,50 L1440,0 Z"
          fill="#ffffff"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10 lg:pt-12">
        {/* Waitlist CTA card */}
        <div
          id="waitlist"
          className="relative mb-16 scroll-mt-28 overflow-hidden rounded-3xl bg-white p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.45)] sm:p-10 lg:mb-20 lg:p-12"
        >
          {/* Gradient border top */}
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-[#6be3c6] to-primary-300" />

          <div className="text-center">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] text-gray-900 sm:text-[30px] lg:text-[36px]">
              Join the{' '}
              <span className="bg-gradient-to-r from-primary-700 via-primary to-[#6be3c6] bg-clip-text text-transparent">
                FlashReply waitlist
              </span>
            </h2>
            <p className="mt-3 text-[14px] text-gray-600 sm:text-[15px]">
              Be first in line for the AI WhatsApp CRM that closes leads.
            </p>

            <form
              className="mx-auto mt-6 flex max-w-3xl flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Your name"
                className="flex-1 rounded-full border border-gray-200 bg-gray-50 px-5 py-3 text-[14px] text-gray-900 placeholder-gray-400 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 rounded-full border border-gray-200 bg-gray-50 px-5 py-3 text-[14px] text-gray-900 placeholder-gray-400 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#fff475] via-[#b7f383] to-[#6be3c6] px-6 py-3 text-[14px] font-semibold text-gray-900 transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Join the Waitlist
                <Sparkles
                  className="h-4 w-4 transition-transform group-hover:rotate-12"
                  strokeWidth={2.25}
                />
              </button>
            </form>
          </div>
        </div>

        {/* Footer links grid — mirrors header navigation */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          <FooterColumn heading="Features" items={FEATURE_LINKS} />
          <FooterColumn heading="Industries" items={INDUSTRY_LINKS} />
          <FooterColumn heading="Channels &amp; Integrations" items={CHANNEL_LINKS} />
          <FooterColumn heading="Quick Links" items={QUICK_LINKS} />

          {/* Logo column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-sm"
            >
              <img
                src={LOGO_URL}
                alt="FlashReply"
                className="h-9 w-auto object-contain"
                draggable={false}
              />
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-gray-500">
              The AI WhatsApp CRM built for India&rsquo;s B2C brands. Capture,
              qualify and close every lead — automatically.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom row: newsletter + socials + certs */}
        <div className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          {/* Newsletter + socials */}
          <div>
            <div className="text-[14px] font-bold text-white">
              Subscribe to our newsletter
            </div>
            <form
              className="mt-3 flex max-w-md gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="What's your email?"
                className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[13.5px] text-white placeholder-gray-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-primary-600"
              >
                Subscribe
              </button>
            </form>

            {/* Socials */}
            <div className="mt-5 flex items-center gap-3">
              <SocialLink href="#linkedin" label="LinkedIn">
                <Linkedin className="h-4 w-4" strokeWidth={2} />
              </SocialLink>
              <SocialLink href="#instagram" label="Instagram">
                <Instagram className="h-4 w-4" strokeWidth={2} />
              </SocialLink>
              <SocialLink href="#twitter" label="X (Twitter)">
                <Twitter className="h-4 w-4" strokeWidth={2} />
              </SocialLink>
              <SocialLink href="#youtube" label="YouTube">
                <Youtube className="h-4 w-4" strokeWidth={2} />
              </SocialLink>
              <SocialLink href="#facebook" label="Facebook">
                <Facebook className="h-4 w-4" strokeWidth={2} />
              </SocialLink>
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-4 lg:justify-end">
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777888569/Meta_Business_Partned-removebg-preview_zp0shg.png"
                alt="Meta Business Partner"
                className="h-10 w-auto select-none object-contain brightness-0 invert sm:h-11"
                draggable={false}
              />
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890681/Cert_Media_Buying_Pro_800_icmhcw.png"
                alt="Certified Media Buying Professional"
                className="h-12 w-12 select-none rounded-full object-cover sm:h-14 sm:w-14"
                draggable={false}
              />
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890682/twitter_thumb_201604_Digital_Mar_Assoc_800_eqykz6.png"
                alt="Certified Digital Marketing Associate"
                className="h-12 w-12 select-none rounded-full object-cover sm:h-14 sm:w-14"
                draggable={false}
              />
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890682/1742995158018_nys3ur.jpg"
                alt="Certified Technical Professional on WhatsApp Business Platform"
                className="h-12 w-12 select-none rounded-full object-cover sm:h-14 sm:w-14"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Legal row */}
        <div className="flex flex-col items-start justify-between gap-3 py-6 text-[12.5px] text-gray-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#fair-use" className="hover:text-primary-300 transition-colors">
              Fair Use Policy
            </a>
            <a href="#terms" className="hover:text-primary-300 transition-colors">
              Terms of Service
            </a>
            <a href="#privacy" className="hover:text-primary-300 transition-colors">
              Privacy Policy
            </a>
          </div>
          <div>© FlashReply 2026</div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  items,
  children,
}: {
  heading: string;
  items: LinkItem[];
  children?: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[14px] font-bold text-white">{heading}</div>
      <ul className="mt-4 space-y-2.5">
        {items.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-[13.5px] text-gray-400 transition-colors hover:text-primary-300"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-gray-300 transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary-300"
    >
      {children}
    </a>
  );
}

