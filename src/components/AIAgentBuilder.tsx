import { ArrowRight, Image as ImageIcon, Sparkles } from 'lucide-react';

export default function AIAgentBuilder() {
  return (
    <section className="relative overflow-hidden bg-gray-900">
      {/* Decorative green glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[620px] rounded-full bg-primary-700/30 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        {/* Hero band */}
        <div className="text-center">

          <h2 className="mx-auto mt-4 max-w-4xl text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[54px]">
            Build the{' '}
            <span className="bg-gradient-to-r from-primary-300 via-primary to-[#6be3c6] bg-clip-text text-transparent">
              AI sales agent
            </span>{' '}
            your customers will actually love
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-gray-300 sm:text-[17px]">
            Your team is brilliant at closing deals — but they can&rsquo;t be
            online at 2 AM. Chatbots never sleep, but they crumble the moment a
            buyer goes off-script. FlashBot gives you the closing instincts of
            your best rep, with the 24/7 reach of AI.
          </p>
          <a
            href="#flashbot"
            className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-primary-300 transition-all hover:gap-3 hover:text-primary-200"
          >
            Explore FlashBot
            <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </div>

        {/* Top row — 2 cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          <FeatureCard
            title="Sell faster without hiring more"
            description="FlashBot does more than answer questions. It qualifies buyers, shares catalogs, books demos and captures payment details — so your reps spend their day only on the hot, ready-to-close leads."
            image="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777909188/Sell_faster_without_hiring_more_gkh2km.png"
          />
          <FeatureCard
            title="AI agents you can actually trust"
            description="No worry about losing control. Train FlashBot on your own catalog, set guardrails with a visual builder, and stress-test responses for tone and accuracy — all before a single customer interacts."
            image="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777909189/AI_agents_you_can_actually_trust_uhfhdr.png"
          />
        </div>

        {/* Bottom row — full-width card */}
        <div className="mt-6 lg:mt-7">
          <WideCard />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800/90 via-gray-900 to-gray-900 p-7 ring-1 ring-white/5 transition-all hover:ring-white/10">
      {/* Subtle inner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
      />

      <h3 className="relative z-10 text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[24px]">
        {title}
      </h3>
      <p className="relative z-10 mt-3 text-[14.5px] leading-relaxed text-gray-300">
        {description}
      </p>

      {/* Image / placeholder */}
      {image ? (
        <div className="relative z-10 -mx-3 mt-7 flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl sm:-mx-4">
          <img
            src={image}
            alt={`${title} preview`}
            className="block max-h-[360px] w-full select-none object-contain"
            draggable={false}
          />
        </div>
      ) : (
        <div className="relative z-10 mt-7 flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.03] backdrop-blur-sm">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
              <ImageIcon className="h-5 w-5 text-primary-300" strokeWidth={2} />
            </span>
            <div className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary-300">
              Image Placeholder
            </div>
            <div className="mt-1 text-[12.5px] text-gray-400">
              Product preview goes here
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WideCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800/90 via-gray-900 to-gray-900 p-7 ring-1 ring-white/5 sm:p-9 lg:p-10">
      {/* Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-primary-600/20 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        {/* Left: text + CTA */}
        <div>
          <h3 className="text-[26px] font-bold leading-[1.15] tracking-[-0.01em] text-white sm:text-[30px] lg:text-[34px]">
            AI that feels human,
            <br />
            but inhumanly fast
          </h3>
          <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-gray-300">
            Curious how natural FlashBot sounds? Try a live chat with our AI
            agent right now — and watch it qualify, recommend and close in
            Hindi, English and Telugu.
          </p>
          <a
            href="#waitlist"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fff475] via-[#b7f383] to-[#6be3c6] px-5 py-2.5 text-[14px] font-semibold text-gray-900 transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Join the Waitlist
            <Sparkles
              className="h-4 w-4 text-gray-900 transition-transform group-hover:rotate-12"
              strokeWidth={2.25}
            />
          </a>
        </div>

        {/* Right: chat preview */}
        <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl lg:min-h-[320px]">
          <img
            src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777909439/AI_that_feels_human_but_inhumanly_fast_psfgkt.png"
            alt="AI that feels human, but inhumanly fast — FlashBot demo"
            className="block max-h-[420px] w-full select-none object-contain"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
