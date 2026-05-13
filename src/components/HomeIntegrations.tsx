const FLASHREPLY_LOGO =
  'https://res.cloudinary.com/dwqvduqyc/image/upload/v1776356237/FlashReply_Logo_hi0woj.png';

type LogoEntry = { src: string; alt: string };

const LEFT_LOGOS: LogoEntry[] = [
  { src: 'https://doubletick.io/images/integrations/leadsquared_logo.webp', alt: 'LeadSquared' },
  { src: 'https://doubletick.io/images/integrations/hubspot_logo.webp', alt: 'HubSpot' },
  { src: 'https://doubletick.io/images/integrations/salesforce.svg', alt: 'Salesforce' },
  { src: 'https://doubletick.io/images/integrations/tally_logo.webp', alt: 'Tally' },
  { src: 'https://doubletick.io/images/integrations/bitrix24_logo.webp', alt: 'Bitrix24' },
];

const RIGHT_LOGOS: LogoEntry[] = [
  { src: 'https://doubletick.io/images/integrations/zapier_logo.webp', alt: 'Zapier' },
  { src: 'https://doubletick.io/images/integrations/zoho_logo.webp', alt: 'Zoho' },
  { src: 'https://doubletick.io/images/integrations/google_sheet_logo.webp', alt: 'Google Sheets' },
  { src: 'https://doubletick.io/images/integrations/pabbly_logo.webp', alt: 'Pabbly' },
  { src: 'https://doubletick.io/images/integrations/shopify_logo.webp', alt: 'Shopify' },
];

// Diagram canvas
const VB_W = 1320;
const VB_H = 540;
const CARD_W = 100;
const CARD_H = 100;
const CENTER_W = 220;
const CENTER_H = 130;
const CENTER_X = (VB_W - CENTER_W) / 2;
const CENTER_Y = (VB_H - CENTER_H) / 2;

const LEFT_X = [40, 110, 40, 110, 40];
const RIGHT_X = [
  VB_W - CARD_W - 40,
  VB_W - CARD_W - 110,
  VB_W - CARD_W - 40,
  VB_W - CARD_W - 110,
  VB_W - CARD_W - 40,
];
const Y_POS = [0, 110, 220, 330, 440];

const BEND_OFFSET = [55, 90, 0, 90, 55];
const ENTRY_DY = [-45, -22, 0, 22, 45];

const HUB_MID_Y = CENTER_Y + CENTER_H / 2;

const CORNER_R = 14;

function roundedLPath(sx: number, sy: number, bx: number, ex: number, ey: number) {
  if (Math.abs(sy - ey) < CORNER_R * 2) {
    return `M ${sx} ${sy} L ${ex} ${ey}`;
  }
  const dy = ey > sy ? 1 : -1;
  const approachDx = bx > sx ? 1 : -1;
  const exitDx = ex > bx ? 1 : -1;
  return [
    `M ${sx} ${sy}`,
    `L ${bx - approachDx * CORNER_R} ${sy}`,
    `Q ${bx} ${sy} ${bx} ${sy + dy * CORNER_R}`,
    `L ${bx} ${ey - dy * CORNER_R}`,
    `Q ${bx} ${ey} ${bx + exitDx * CORNER_R} ${ey}`,
    `L ${ex} ${ey}`,
  ].join(' ');
}

function leftLPath(i: number) {
  const sx = LEFT_X[i] + CARD_W;
  const sy = Y_POS[i] + CARD_H / 2;
  const ex = CENTER_X;
  const ey = HUB_MID_Y + ENTRY_DY[i];

  if (BEND_OFFSET[i] === 0) {
    return `M ${sx} ${sy} L ${ex} ${ey}`;
  }
  return roundedLPath(sx, sy, sx + BEND_OFFSET[i], ex, ey);
}

function rightLPath(i: number) {
  const sx = RIGHT_X[i];
  const sy = Y_POS[i] + CARD_H / 2;
  const ex = CENTER_X + CENTER_W;
  const ey = HUB_MID_Y + ENTRY_DY[i];

  if (BEND_OFFSET[i] === 0) {
    return `M ${sx} ${sy} L ${ex} ${ey}`;
  }
  return roundedLPath(sx, sy, sx - BEND_OFFSET[i], ex, ey);
}

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

export default function HomeIntegrations() {
  return (
    <section className="relative bg-[#f2f2f2] py-16 lg:py-20 overflow-hidden">
      <style>{`
        @keyframes flrFlow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -380; }
        }
        .flr-flow-line {
          stroke-dasharray: 36 340;
          animation: flrFlow 4.5s linear infinite;
        }
        @keyframes flrPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.025); }
        }
        .flr-hub {
          animation: flrPulse 3.6s ease-in-out infinite;
        }
        @keyframes flrFadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .flr-card {
          animation: flrFadeUp 0.6s ease-out both;
        }
      `}</style>

      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-bold tracking-[-0.02em] text-gray-900 text-[36px] leading-[1.1] sm:text-[44px] lg:text-[52px]">
            Plays well with <span className="text-primary-600">your stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-[16px] sm:text-[18px]">
            FlashReply connects to the tools you already use — sync data, automate flows, and reach customers wherever they are.
          </p>
        </div>

        {/* Desktop diagram */}
        <div className="hidden lg:block relative mx-auto mt-6 max-w-[1320px] aspect-[1320/540]">
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            {/* Static base trails */}
            {LEFT_LOGOS.map((_, i) => (
              <path
                key={`base-l-${i}`}
                d={leftLPath(i)}
                stroke="rgba(17,17,17,0.32)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            ))}
            {RIGHT_LOGOS.map((_, i) => (
              <path
                key={`base-r-${i}`}
                d={rightLPath(i)}
                stroke="rgba(17,17,17,0.32)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            ))}

            {/* Animated flowing pulses */}
            {LEFT_LOGOS.map((_, i) => (
              <path
                key={`flow-l-${i}`}
                d={leftLPath(i)}
                stroke="#35c96b"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="flr-flow-line"
                style={{ animationDelay: `${i * 0.55}s` }}
              />
            ))}
            {RIGHT_LOGOS.map((_, i) => (
              <path
                key={`flow-r-${i}`}
                d={rightLPath(i)}
                stroke="#35c96b"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="flr-flow-line"
                style={{ animationDelay: `${i * 0.55 + 0.28}s` }}
              />
            ))}
          </svg>

          {/* Left logos */}
          {LEFT_LOGOS.map((logo, i) => (
            <LogoCard
              key={`l-${i}`}
              logo={logo}
              left={LEFT_X[i]}
              top={Y_POS[i]}
              delay={i * 0.08}
            />
          ))}

          {/* Right logos */}
          {RIGHT_LOGOS.map((logo, i) => (
            <LogoCard
              key={`r-${i}`}
              logo={logo}
              left={RIGHT_X[i]}
              top={Y_POS[i]}
              delay={i * 0.08 + 0.15}
            />
          ))}

          {/* Center FlashReply hub */}
          <div
            className="flr-hub absolute z-10 flex items-center justify-center rounded-2xl bg-white p-6 border-2 border-primary"
            style={{
              left: pct(CENTER_X, VB_W),
              top: pct(CENTER_Y, VB_H),
              width: pct(CENTER_W, VB_W),
              height: pct(CENTER_H, VB_H),
            }}
          >
            <img
              src={FLASHREPLY_LOGO}
              alt="FlashReply"
              className="max-h-16 w-auto object-contain"
              draggable={false}
            />
          </div>
        </div>

        {/* Mobile/tablet fallback */}
        <div className="lg:hidden mt-8">
          <div className="mx-auto mb-10 flex w-fit items-center justify-center rounded-2xl bg-white px-8 py-5 border-2 border-primary flr-hub">
            <img src={FLASHREPLY_LOGO} alt="FlashReply" className="h-12 w-auto" />
          </div>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 justify-items-center">
            {[...LEFT_LOGOS, ...RIGHT_LOGOS].map((logo, i) => (
              <div
                key={i}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white border border-gray-200 p-3"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-10 max-w-[70%] object-contain"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoCard({
  logo,
  left,
  top,
  delay,
}: {
  logo: LogoEntry;
  left: number;
  top: number;
  delay: number;
}) {
  return (
    <div
      className="flr-card absolute z-[5] flex items-center justify-center rounded-full bg-white border border-gray-200"
      style={{
        left: pct(left, VB_W),
        top: pct(top, VB_H),
        width: pct(CARD_W, VB_W),
        height: pct(CARD_H, VB_H),
        animationDelay: `${delay}s`,
      }}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        className="max-h-[55%] max-w-[60%] object-contain"
        draggable={false}
      />
    </div>
  );
}
