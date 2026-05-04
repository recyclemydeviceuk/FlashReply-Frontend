import { useState } from 'react';
import {
  Inbox,
  KanbanSquare,
  Workflow,
  Languages,
  ChevronDown,
  TrendingUp,
} from 'lucide-react';

type Benefit = {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  benefit: string;
  description: string;
  image?: string;
};

const BENEFITS: Benefit[] = [
  {
    icon: KanbanSquare,
    title: 'Visual pipeline with AI scoring',
    benefit: 'Close rate up to 32%',
    description:
      'Kanban stages, deal value, AI lead scoring and revenue forecasting — reps work the right deal at the right time. No more hot leads slipping out of mind on a Thursday.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777899155/Visual_pipeline_mqymzl.png',
  },
  {
    icon: Inbox,
    title: 'One inbox, your whole team',
    benefit: 'First reply in under 60 seconds',
    description:
      'One WhatsApp number, your whole team selling together. Smart auto-assignment, internal mentions, AI-to-human handover and SLAs — so no message goes cold, even at peak hours.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777899155/One_inbox_your_whole_team_e2eafp.png',
  },
  {
    icon: Workflow,
    title: 'No-code automation flows',
    benefit: 'Recover up to 28% of dropped carts',
    description:
      'Visual if/else workflows, drip campaigns, instant replies and festival nudges — set them up once, then watch them recover dropped carts and re-engage dormant leads forever.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777899155/No-code_automation_flows_qw1h08.png',
  },
  {
    icon: Languages,
    title: 'Multi-language AI for India',
    benefit: '2× more replies in Hindi & Telugu',
    description:
      'AI replies natively in Hindi, English and Telugu — qualifies buyers, sends catalogs and answers FAQs in your customer’s language. More replies, faster trust, higher CSAT.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777899155/Multi-language_AI_for_India_ldm3cy.png',
  },
];

export default function FeaturesBenefits() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Eyebrow + headline */}
        <div className="text-center">
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-primary-600">
            Features &amp; Benefits
          </div>
          <h2 className="mt-4 text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900 sm:text-[38px] lg:whitespace-nowrap lg:text-[46px]">
            Every WhatsApp lead, captured and closed.
          </h2>
        </div>

        {/* 2-col grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:items-stretch lg:gap-8">
          {/* Left: Accordion */}
          <div className="space-y-3">
            {BENEFITS.map((b, i) => {
              const isActive = i === active;
              const Icon = b.icon;
              return (
                <button
                  key={b.title}
                  type="button"
                  onClick={() => setActive(isActive ? -1 : i)}
                  className={`group block w-full rounded-xl px-5 py-5 text-left transition-colors duration-300 sm:px-6 ${
                    isActive
                      ? 'bg-gray-900 text-white'
                      : 'bg-primary-50 text-gray-900 hover:bg-primary-100'
                  }`}
                  aria-expanded={isActive}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden">
                      <Icon
                        className={`h-[18px] w-[18px] shrink-0 transition-colors duration-300 ${
                          isActive ? 'text-primary-300' : 'text-primary-600'
                        }`}
                        strokeWidth={2}
                      />
                      <span className="truncate text-[13.5px] font-semibold sm:text-[14px]">
                        {b.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                        isActive ? 'rotate-180 text-white' : 'text-gray-500'
                      }`}
                      strokeWidth={2}
                    />
                  </div>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isActive
                        ? 'mt-3 grid-rows-[1fr] opacity-100'
                        : 'mt-0 grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden pl-[28px]">
                      {/* Benefit chip */}
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-semibold text-primary-300 ring-1 ring-primary/30">
                        <TrendingUp className="h-3 w-3" strokeWidth={2.5} />
                        {b.benefit}
                      </span>
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-gray-300">
                        {b.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Product preview — all images stacked, active (or first as fallback) visible */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-500 to-primary-700 px-5 pt-5 sm:px-6 sm:pt-6 lg:px-7 lg:pt-7">
            <div className="relative grid min-h-[420px] w-full lg:min-h-[520px]">
              {BENEFITS.map((b, i) => {
                if (!b.image) return null;
                const effectiveActive = active < 0 ? 0 : active;
                const isActive = effectiveActive === i;
                return (
                  <img
                    key={b.title}
                    src={b.image}
                    alt={`${b.title} preview`}
                    className={`col-start-1 row-start-1 block h-full w-full select-none self-end justify-self-center rounded-t-2xl object-contain object-bottom shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      isActive
                        ? 'translate-x-0 scale-100 opacity-100 blur-0'
                        : 'pointer-events-none translate-x-6 scale-[0.985] opacity-0 blur-[3px]'
                    }`}
                    draggable={false}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
