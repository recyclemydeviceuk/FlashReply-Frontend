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

export default function HomeCertifications() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="rounded-3xl bg-[#ffffe6] px-8 py-16 sm:px-12 lg:px-20 lg:py-20">
          <div className="text-center">
            <h2 className="font-bold tracking-[-0.02em] text-gray-900 text-[36px] leading-[1.1] sm:text-[44px] lg:text-[52px]">
              Certifications that <span className="text-primary-600">matter</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 text-[16px] sm:text-[18px]">
              FlashReply is built and operated by certified partners — recognized by the platforms and bodies that govern modern marketing.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16">
            {CERTIFICATIONS.map((cert) => (
              <img
                key={cert.alt}
                src={cert.src}
                alt={cert.alt}
                className="h-16 w-auto select-none object-contain sm:h-20 lg:h-24"
                draggable={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
