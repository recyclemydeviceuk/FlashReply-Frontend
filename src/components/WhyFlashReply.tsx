import {
  Inbox,
  Workflow,
  Target,
  Megaphone,
  KanbanSquare,
  Sparkles,
  ArrowRight,
  Image as ImageIcon,
} from 'lucide-react';

type FeatureCard = {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
  highlight?: boolean;
  image?: string;
};

const FEATURES: FeatureCard[] = [
  {
    icon: Inbox,
    title: 'Team Inbox',
    description:
      'Centralize WhatsApp chats with smart routing, mentions and AI-to-human handover.',
    highlight: true,
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904972/Team_Inbox-Photoroom_qvluhv.png',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    description:
      'Visual no-code flows and drip follow-ups — recover dropped carts on autopilot.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904959/Workflow_Automation-Photoroom_bjpa5y.png',
  },
  {
    icon: Target,
    title: 'Lead Capture',
    description:
      'Click-to-WhatsApp ads, QR codes and missed calls — all source-tagged and AI-qualified.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904950/Lead_Capture-Photoroom_ukdofn.png',
  },
  {
    icon: Megaphone,
    title: 'Broadcast Campaigns',
    description:
      'Bulk WhatsApp with A/B-tested copy and smart-time delivery — without account bans.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904951/Broadcast_Campaigns-Photoroom_l1rwbs.png',
  },
  {
    icon: KanbanSquare,
    title: 'Sales Pipeline',
    description:
      'Kanban stages with AI lead scoring, deal value and revenue forecasting.',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904951/Sales_Pipeline-Photoroom_gl0j3n.png',
  },
  {
    icon: Sparkles,
    title: 'AI Sales Assistant',
    description:
      'AI replies in Hindi, English and Telugu — books appointments and sends catalogs 24/7.',
    highlight: true,
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777904975/AI_Sales_Assistant-Photoroom_hhmuj2.png',
  },
];

export default function WhyFlashReply() {
  return (
    <section className="relative bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-primary-600">
            Why choose FlashReply
          </div>
          <h2 className="mx-auto mt-4 max-w-3xl text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900 sm:text-[44px] lg:text-[50px]">
            The #OG CRM That Does Everything For You
          </h2>
          <a
            href="#features"
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary-700 transition-all hover:gap-2.5"
          >
            Explore the full feature list
            <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {FEATURES.map((f) => (
            <FeatureCardView key={f.title} feature={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCardView({ feature }: { feature: FeatureCard }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-primary-50 via-primary-50 to-primary-300/60 p-7 ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-25px_rgba(17,24,39,0.25)]">
      {/* Title */}
      <h3 className="text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-gray-900 sm:text-[22px]">
        {feature.title}
      </h3>

      {/* Description — fits in 2 lines */}
      <p className="mt-2.5 min-h-[44px] text-[14px] leading-[1.55] text-gray-600">
        {feature.description}
      </p>

      {/* Visual / preview */}
      {feature.image ? (
        <div className="-mx-3 mt-6 flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-2xl sm:-mx-4 lg:min-h-[320px]">
          <img
            src={feature.image}
            alt={`${feature.title} preview`}
            className="block max-h-[360px] w-full select-none object-contain lg:max-h-[400px]"
            draggable={false}
          />
        </div>
      ) : (
        <div className="mt-6 flex min-h-[200px] flex-1 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-primary/25 bg-white/55">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-primary/15">
              <ImageIcon className="h-5 w-5 text-primary-600" strokeWidth={2} />
            </span>
            <div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary-700">
              Image Placeholder
            </div>
            <div className="mt-1 text-[12.5px] text-gray-500">
              Product preview goes here
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
