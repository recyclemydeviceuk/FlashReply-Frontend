import { Linkedin, Instagram, Youtube, Facebook } from 'lucide-react';

const FLASHREPLY_LOGO =
  'https://res.cloudinary.com/dwqvduqyc/image/upload/v1776356237/FlashReply_Logo_hi0woj.png';

type LinkItem = { label: string; href: string };
type Column = { title: string; items: LinkItem[] };

const COLUMNS: Column[] = [
  {
    title: 'Product',
    items: [
      { label: 'Team Inbox', href: '#inbox' },
      { label: 'WhatsApp Chatbot', href: '#chatbot' },
      { label: 'Workflow Automation', href: '#automation' },
      { label: 'Sales Pipeline', href: '#pipeline' },
      { label: 'AI Sales Assistant', href: '#ai' },
      { label: 'Broadcast Campaigns', href: '#campaigns' },
      { label: 'Payments in Chat', href: '#payments' },
      { label: 'Analytics & ROI', href: '#analytics' },
      { label: 'All features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Industries',
    items: [
      { label: 'E-commerce & D2C', href: '#ecommerce' },
      { label: 'Real Estate', href: '#real-estate' },
      { label: 'Travel & Hospitality', href: '#travel' },
      { label: 'Education & Coaching', href: '#education' },
      { label: 'Beauty & Wellness', href: '#beauty' },
      { label: 'Healthcare & Clinics', href: '#healthcare' },
      { label: 'Automotive', href: '#automotive' },
      { label: 'Financial Services', href: '#fintech' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Help center', href: '#help' },
      { label: 'Blog', href: '#blog' },
      { label: 'Customer stories', href: '#stories' },
      { label: 'Webinars', href: '#webinars' },
      { label: 'WhatsApp API docs', href: '#api-docs' },
      { label: 'Glossary', href: '#glossary' },
      { label: 'Status page', href: '#status' },
      { label: 'Developers', href: '#developers' },
    ],
  },
  {
    title: 'Partners',
    items: [
      { label: 'Affiliate program', href: '#affiliate' },
      { label: 'Agency partners', href: '#agency' },
      { label: 'Integration partners', href: '#integration-partners' },
      { label: 'Become a partner', href: '#partner' },
      { label: 'Find an expert', href: '#expert' },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About us', href: '#about' },
      { label: 'Contact us', href: '#contact' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press', href: '#press' },
      { label: 'Security', href: '#security' },
      { label: 'GDPR', href: '#gdpr' },
    ],
  },
];

const BOTTOM_LINKS: LinkItem[] = [
  { label: 'Cookie Settings', href: '#cookies' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms of service', href: '#terms' },
  { label: 'Acceptable Use Policy', href: '#aup' },
  { label: 'Legal notice', href: '#legal' },
  { label: 'Refund Policy', href: '#refund' },
];

export default function HomeFooter() {
  return (
    <footer className="bg-[#f3faf2] pt-16 lg:pt-20">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Top row: logo + socials */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="inline-flex items-center">
            <img
              src={FLASHREPLY_LOGO}
              alt="FlashReply"
              className="h-8 w-auto object-contain"
              draggable={false}
            />
          </a>

          <div className="flex items-center gap-3">
            <SocialIcon href="#" label="X (Twitter)">
              <XGlyph className="h-4 w-4" />
            </SocialIcon>
            <SocialIcon href="#" label="LinkedIn">
              <Linkedin className="h-4 w-4" strokeWidth={2} />
            </SocialIcon>
            <SocialIcon href="#" label="Instagram">
              <Instagram className="h-4 w-4" strokeWidth={2} />
            </SocialIcon>
            <SocialIcon href="#" label="YouTube">
              <Youtube className="h-4 w-4" strokeWidth={2} />
            </SocialIcon>
            <SocialIcon href="#" label="Facebook">
              <Facebook className="h-4 w-4" strokeWidth={2} />
            </SocialIcon>
          </div>
        </div>

        {/* Columns */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-gray-900">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[14px] text-gray-700 transition-colors hover:text-primary-700"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-14 border-t border-gray-200" />

        {/* Bottom row */}
        <div className="flex flex-col items-start justify-between gap-4 py-6 text-[13px] text-gray-600 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {BOTTOM_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-gray-900"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-gray-600">
            © FlashReply {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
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
      className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white transition-colors hover:bg-black"
    >
      {children}
    </a>
  );
}

function XGlyph({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2H21l-6.518 7.451L22 22h-6.84l-5.36-7.013L3.5 22H.74l6.95-7.94L1.5 2h7.02l4.84 6.39L18.244 2Zm-2.4 18h1.886L6.27 4H4.247l11.597 16Z" />
    </svg>
  );
}
