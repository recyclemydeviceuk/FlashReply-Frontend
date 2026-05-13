type Problem = {
  title: string;
  image: string;
  bg: string;
};

const PROBLEMS: Problem[] = [
  {
    title: 'One inbox, Multiple customers',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778667252/One_inbox_Multiple_customers_l2lotl.png',
    bg: '#01714a',
  },
  {
    title: 'Communication delay',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778667503/Communication_delay_qg0pjp.png',
    bg: '#026943',
  },
  {
    title: 'Getting number banned',
    image:
      'https://res.cloudinary.com/dwqvduqyc/image/upload/v1778667554/Getting_number_banned_mpf59i.png',
    bg: '#026943',
  },
];

export default function HomeProblems() {
  return (
    <section className="bg-[#ffffe6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-10 lg:px-20">
        <h2 className="text-center font-bold tracking-[-0.02em] text-gray-900 text-[36px] leading-[1.1] sm:text-[44px] lg:text-[52px]">
          Problems we are solving
        </h2>

        <div className="mt-14 grid gap-8 lg:gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div key={p.title} className="flex flex-col items-center">
              <div
                className="w-full overflow-hidden rounded-2xl"
                style={{ backgroundColor: p.bg }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="block w-full aspect-[4/3] object-contain"
                  draggable={false}
                />
              </div>
              <p className="mt-6 text-center text-[20px] lg:text-[22px] font-semibold text-gray-900">
                {p.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
