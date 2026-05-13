import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type Feature = {
  title: string;
  image: string;
};

const FEATURES: Feature[] = [
  {
    title: 'Team Inbox',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778668958/Team_Inbox_2_sef90e.png',
  },
  {
    title: 'WhatsApp Chatbot',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778668959/WhatsApp_Chatbot_o7hg3e.png',
  },
  {
    title: 'Workflow Automation',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778668959/Workflow_Automation_2_ripm1a.png',
  },
  {
    title: 'Click-to-WhatsApp Ads',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778668959/Click-to-WhatsApp_Ads_en1fxc.png',
  },
  {
    title: 'Broadcast Campaigns',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670773/Broadcast_Campaigns_2_cbgm0c.png',
  },
  {
    title: 'Sales Pipeline',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670773/Sales_Pipeline_2_ruxx6k.png',
  },
  {
    title: 'AI Sales Assistant',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670934/AI_SALES_ASSISTENT_yd2n1x.png',
  },
  {
    title: 'Payments in Chat',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670774/Payments_in_Chat_e4ugog.png',
  },
  {
    title: 'Analytics & ROI',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670773/Analytics_ROI_yey5xq.png',
  },
  {
    title: 'Green Tick Verification',
    image: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778670773/Green_Tick_Verification_ir9otv.png',
  },
];

const SLIDES = 2;

export default function HomeFeatures() {
  const [slide, setSlide] = useState(0);

  const goPrev = () => setSlide((s) => Math.max(0, s - 1));
  const goNext = () => setSlide((s) => Math.min(SLIDES - 1, s + 1));

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-10 lg:px-20">
        <h2 className="font-bold tracking-[-0.02em] text-gray-900 text-[36px] leading-[1.1] sm:text-[44px] lg:text-[52px]">
          Features that <span className="text-primary-600">helps</span> you
        </h2>

        <div className="relative mt-12">
          {/* Carousel viewport */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ transform: `translateX(-${slide * 100}%)` }}
            >
              {[0, 1].map((slideIdx) => (
                <div
                  key={slideIdx}
                  className="grid w-full shrink-0 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
                >
                  {FEATURES.slice(slideIdx * 5, slideIdx * 5 + 5).map((f) => (
                    <FeatureCard key={f.title} feature={f} />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <button
            type="button"
            onClick={goPrev}
            disabled={slide === 0}
            aria-label="Previous features"
            className="absolute left-[-22px] top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition-opacity hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={slide === SLIDES - 1}
            aria-label="Next features"
            className="absolute right-[-22px] top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition-opacity hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2.25} />
          </button>
        </div>

        {/* Slide dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: SLIDES }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                slide === i ? 'w-8 bg-gray-900' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-primary">
      <h3 className="text-[16px] font-bold leading-tight text-gray-900 lg:text-[17px]">
        {feature.title}
      </h3>
      <div className="mt-4 flex flex-1 items-center justify-center">
        <img
          src={feature.image}
          alt={feature.title}
          className="block w-full max-w-[180px] aspect-square object-contain rounded-2xl"
          draggable={false}
        />
      </div>
    </div>
  );
}
