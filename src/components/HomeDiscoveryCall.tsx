import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function HomeDiscoveryCall() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire to backend / Supabase later
    console.log({ name, email, phone });
  };

  return (
    <section id="discovery-call" className="bg-primary-800 py-20 lg:py-28 scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="text-center">
          <h2 className="font-bold tracking-[-0.02em] text-white text-[36px] leading-[1.1] sm:text-[44px] lg:text-[56px]">
            Get a <span className="text-primary-200">discovery call</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] sm:text-[18px] text-white/80">
            See how FlashReply turns every WhatsApp chat into revenue. Leave your details — we'll reach out to walk you through it.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-5xl"
        >
          <div className="flex flex-col rounded-2xl bg-white p-2 sm:flex-row sm:items-center">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="flex-1 bg-transparent px-5 py-3.5 text-[15px] text-gray-900 outline-none placeholder:text-gray-400 border-b border-gray-200 sm:border-b-0 sm:border-r"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="flex-1 bg-transparent px-5 py-3.5 text-[15px] text-gray-900 outline-none placeholder:text-gray-400 border-b border-gray-200 sm:border-b-0 sm:border-r"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              required
              className="flex-1 bg-transparent px-5 py-3.5 text-[15px] text-gray-900 outline-none placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="group mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-black sm:ml-2 sm:mt-0"
            >
              Get me the access
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={2.5}
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
