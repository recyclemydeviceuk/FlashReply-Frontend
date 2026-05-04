const CERTIFICATIONS: { src: string; alt: string }[] = [
  {
    src: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777888569/Meta_Business_Partned-removebg-preview_zp0shg.png',
    alt: 'Meta Business Partner',
  },
  {
    src: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890681/Cert_Media_Buying_Pro_800_icmhcw.png',
    alt: 'Certified Media Buying Professional',
  },
  {
    src: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890682/twitter_thumb_201604_Digital_Mar_Assoc_800_eqykz6.png',
    alt: 'Digital Marketing Association',
  },
  {
    src: 'https://res.cloudinary.com/dwqvduqyc/image/upload/v1777890682/1742995158018_nys3ur.jpg',
    alt: 'Certified Partner',
  },
];

export default function TrustBanner() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-10 lg:px-10 lg:py-10">
        {/* Green panel with headline */}
        <div className="rounded-2xl bg-primary px-7 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
          <h2 className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[28px] lg:text-[32px]">
            Certifications That Matters!
          </h2>
        </div>

        {/* Certification badges — single row on white */}
        <div className="flex flex-nowrap items-center justify-center gap-5 overflow-x-auto sm:gap-7 lg:justify-start lg:gap-8">
          {CERTIFICATIONS.map((cert) => (
            <img
              key={cert.alt}
              src={cert.src}
              alt={cert.alt}
              className="h-14 w-auto shrink-0 select-none object-contain sm:h-16 lg:h-20"
              draggable={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
