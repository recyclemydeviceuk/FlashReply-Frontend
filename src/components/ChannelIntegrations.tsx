import { ArrowRight } from 'lucide-react';

export default function ChannelIntegrations() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-primary-50 via-primary-100/60 to-primary-200/60 p-8 ring-1 ring-black/[0.06] sm:p-12 lg:p-16">
          {/* Soft decorative glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[120%] -translate-x-1/2 rounded-full bg-white/60 blur-3xl"
          />

          {/* Header */}
          <div className="relative text-center">

            <h2 className="mx-auto mt-4 max-w-2xl text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-gray-900 sm:text-[38px] lg:text-[44px]">
              Every channel. One inbox.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-gray-600 sm:text-[16px]">
              Meta, WhatsApp, Instagram, Telegram &amp; Messenger — connected in 3 minutes.
            </p>
            <a
              href="#integrations"
              className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary-700 transition-all hover:gap-2.5 hover:text-primary-800"
            >
              Explore all integrations
              <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
            </a>
          </div>

          {/* Wired integration visual — full width, no padding */}
          <div className="relative -mx-8 -mb-8 mt-10 sm:-mx-12 sm:-mb-12 lg:-mx-16 lg:-mb-16 lg:mt-12">
            <img
              src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777910305/Every_channel._One_inbox._soruwm.png"
              alt="FlashReply connects Meta, WhatsApp, Instagram, Telegram and Messenger into one inbox"
              className="block w-full select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
