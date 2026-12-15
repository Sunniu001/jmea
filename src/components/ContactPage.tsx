import { useState } from 'react';

const SUBJECT_OPTIONS = [
  'Membership',
  'Events',
  'Partnership',
  'Media',
  'Other',
] as const;

type SubjectOption = (typeof SUBJECT_OPTIONS)[number];

interface ContactPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<SubjectOption>('Membership');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(`[JMEA ${subject}] Inquiry from ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Subject: ${subject}`,
      '',
      message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    window.location.href = `mailto:connect@jmea.org.in?subject=${mailSubject}&body=${encodeURIComponent(bodyLines)}`;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#120c18] pt-20 text-stone-100">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#0d0812]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-stone-300 transition-colors hover:text-amber-300 cursor-pointer"
          >
            <span>&larr;</span>
            <span>Back to Home</span>
          </button>

          <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-stone-400">
            RANCHI &bull; JAMSHEDPUR &bull; DHANBAD &bull; BOKARO
          </span>
        </div>
      </div>

      {/* Dark Hero Header */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#160e20] to-[#120c18]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#ef6c22]">
            CONTACT JMEA
          </p>
          <h1 className="mt-3 font-sans text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            Let&apos;s talk
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-stone-300">
            Questions about memberships, events, industry partnerships, or collaborations?
            Reach out to the Jharkhand Media &amp; Entertainment Association.
          </p>
        </div>
      </section>

      {/* Main Content on Warm Ivory */}
      <section className="bg-[#FBF5ED] text-[#1c1614]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Details, Bank Info & Community */}
            <div className="space-y-6 lg:col-span-5">
              {/* Direct Contact Cards */}
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                  EMAIL US
                </p>
                <a
                  href="mailto:connect@jmea.org.in"
                  className="mt-2 inline-block font-sans text-lg font-bold text-[#1c1614] hover:text-[#992d17]"
                >
                  connect@jmea.org.in
                </a>
                <p className="mt-1.5 text-xs text-[#5c514b]">
                  Secretariat, memberships, events &amp; official correspondence
                </p>
              </div>

              {/* JMEA Identity Banner Card */}
              <div className="overflow-hidden rounded-xl border border-[#241b35] bg-[#0b0714] text-stone-100 shadow-lg">
                <img
                  src="/assets/jmea-contact-banner.jpg"
                  alt="Jharkhand Media & Entertainment Association Banner"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="font-sans text-base font-bold text-white">
                    Jharkhand Media &amp; Entertainment Association
                  </h2>
                  <p className="mt-1 text-xs text-stone-300">
                    Ranchi Creative Hub, Ranchi, Jharkhand, India
                  </p>
                  <p className="mt-3 border-t border-white/10 pt-3 font-mono text-[11px] tracking-wider uppercase text-amber-300/90">
                    RANCHI &bull; JAMSHEDPUR &bull; DHANBAD &bull; BOKARO
                  </p>
                </div>
              </div>

              {/* Bank Details Card (Inspired by reference, with transparent placeholders) */}
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                  MEMBERSHIP FEE TRANSFER
                </p>
                <h3 className="mt-2 font-sans text-base font-bold text-[#1c1614]">
                  Bank Details for Membership Fees
                </h3>
                <p className="mt-1 text-xs text-[#5c514b]">
                  Share your payment reference with{' '}
                  <a
                    href="mailto:connect@jmea.org.in"
                    className="font-medium text-[#992d17] hover:underline"
                  >
                    connect@jmea.org.in
                  </a>{' '}
                  after transfer.
                </p>

                <dl className="mt-4 space-y-2.5 border-t border-[#eadfd5] pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7a6d65]">Account Name</dt>
                    <dd className="text-right font-medium text-[#1c1614]">
                      Jharkhand Media &amp; Entertainment Association
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7a6d65]">Account Type</dt>
                    <dd className="text-right font-medium text-[#1c1614]">Current Account</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#7a6d65]">Bank &amp; IFSC</dt>
                    <dd className="text-right font-mono text-[11px] text-[#5c514b]">
                      Provided upon membership approval
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Social & Community */}
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6">
                <p className="font-mono text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                  COMMUNITY
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c514b]">
                  Connect with Jharkhand&apos;s creators, studios, and media practitioners.
                </p>
                <a
                  href="https://zurora.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#cbb9a8] bg-white px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#1c1614] transition-colors hover:bg-[#fcf6f0]"
                >
                  <span>Join Community on Zurora</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Right Column: Send a Message Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#e4d5c7] bg-[#fffcf9] p-6 sm:p-8">
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#992d17]">
                  SEND A MESSAGE
                </p>
                <h2 className="mt-2 font-sans text-2xl font-bold text-[#1c1614]">
                  Write to the JMEA Secretariat
                </h2>
                <p className="mt-1 text-sm text-[#5c514b]">
                  We usually reply within a few business days.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c514b]"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-[#dfd0c1] bg-white px-4 py-2.5 text-sm text-[#1c1614] placeholder:text-[#a89888] focus:border-[#992d17] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c514b]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="mt-1.5 w-full rounded-lg border border-[#dfd0c1] bg-white px-4 py-2.5 text-sm text-[#1c1614] placeholder:text-[#a89888] focus:border-[#992d17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c514b]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91"
                      className="mt-1.5 w-full rounded-lg border border-[#dfd0c1] bg-white px-4 py-2.5 text-sm text-[#1c1614] placeholder:text-[#a89888] focus:border-[#992d17] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c514b]">
                      Subject
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SUBJECT_OPTIONS.map((opt) => {
                        const selected = subject === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSubject(opt)}
                            className={`rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#8b2612] text-white'
                                : 'border border-[#dfd0c1] bg-white text-[#5c514b] hover:border-[#bba693] hover:text-[#1c1614]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#5c514b]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your studio, inquiry, event, or partnership idea..."
                      className="mt-1.5 w-full rounded-lg border border-[#dfd0c1] bg-white px-4 py-3 text-sm text-[#1c1614] placeholder:text-[#a89888] focus:border-[#992d17] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#8b2612] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#a22f18] cursor-pointer"
                    >
                      <span>Send Message</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>

                    {submitted && (
                      <p className="text-xs font-medium text-[#0f766e]">
                        Email draft opened for connect@jmea.org.in.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
