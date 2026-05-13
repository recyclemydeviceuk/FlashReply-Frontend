const HERO_IMAGE =
  'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778665260/Hero_image-Photoroom_svab9e.png';

export default function HomeHero() {
  return (
    <section className="relative bg-[#cafde8] rounded-b-[3rem] overflow-hidden lg:min-h-[560px] xl:min-h-[640px] 2xl:min-h-[720px]">
      <div className="mx-auto max-w-[1400px] px-10 lg:px-16 xl:px-20 pt-16 pb-16 lg:pt-20 lg:pb-24 xl:pt-24 xl:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text content */}
          <div>
            {/* Certifications */}
            <div className="mb-6">
              <img
                src="https://res.cloudinary.com/dwqvduqyc/image/upload/v1777888569/Meta_Business_Partned-removebg-preview_zp0shg.png"
                alt="FlashReply certifications — Meta Business Partner, WhatsApp, Razorpay"
                className="h-12 w-auto select-none object-contain sm:h-14"
                draggable={false}
              />
            </div>

            <h1 className="font-bold tracking-[-0.03em] text-gray-900 text-[44px] leading-[1.05] sm:text-[56px] lg:text-[60px] xl:text-[68px] 2xl:text-[76px]">
              <span className="text-primary-600">CRM</span>{' '}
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
                  <path
                    d="M4 16 C 80 4, 220 4, 296 16"
                    fill="none"
                    stroke="#027a48"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-gray-700 sm:text-[19px]">
              We turn every WhatsApp chat into revenue.
            </p>

            <div className="mt-10">
              <a
                href="#discovery-call"
                className="inline-flex items-center justify-center rounded-full bg-gray-900 px-8 py-4 text-[16px] font-semibold text-white transition-transform hover:bg-black active:scale-[0.98]"
              >
                Join the Waitlist
              </a>
            </div>
          </div>

          {/* Mobile image */}
          <div className="lg:hidden -mr-10">
            <img
              src={HERO_IMAGE}
              alt="FlashReply CRM"
              className="block w-full max-w-none select-none"
              draggable={false}
            />
          </div>

          {/* Desktop spacer to reserve grid space */}
          <div className="hidden lg:block" aria-hidden />
        </div>
      </div>

      {/* Desktop image — anchored to section's bottom-right (matches Brevo) */}
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden
        className="hidden lg:block absolute bottom-0 right-0 max-w-none select-none pointer-events-none lg:w-[58%] xl:w-[55%] 2xl:w-[52%]"
        draggable={false}
      />
    </section>
  );
}
