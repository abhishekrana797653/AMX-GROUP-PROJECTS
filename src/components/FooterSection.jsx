import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

export default function FooterSection({ onOpenSiteVisit }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer
      id="enquire"
      className="relative z-10 bg-[#57534a] text-[#fefefe] pt-24 pb-12 px-6 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Top Split: Contact Info & Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-[#fefefe]/15">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#dcb87c] mb-4">
                Enquire
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.06] mb-6">
                Begin the{' '}
                <span className="italic text-[#dcb87c]">conversation</span>
              </h2>
              <p className="text-sm sm:text-base text-[#f3efe6]/80 leading-relaxed max-w-md mb-12">
                Pricing and availability are shared privately. Leave your
                details and the AMX Group Experience Centre will be in touch.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#fefefe]/15 pt-8">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#dcb87c] mb-1">
                  Experience Centre
                </p>
                <p className="text-sm text-[#fefefe]/90">
                  Sector 126, Airport Road, Mohali, Punjab 140301
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#dcb87c] mb-1">
                    Telephone
                  </p>
                  <p className="text-sm text-[#fefefe]/90">+91 75290 19797</p>
                  <p className="text-sm text-[#fefefe]/90">+91 95177 74097</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#dcb87c] mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:info@amxgroup.com"
                    className="text-sm text-[#fefefe]/90 hover:text-[#dcb87c] transition-colors"
                  >
                    info@amxgroup.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Underline-Input Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#dcb87c]/40 bg-[#3f3b33]/40 p-10 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#dcb87c] text-[#dcb87c]">
                  <Check size={22} />
                </div>
                <h3 className="font-serif text-3xl font-light mb-2">
                  Thank you for your enquiry
                </h3>
                <p className="text-sm text-[#f3efe6]/80 max-w-md mx-auto">
                  A senior advisor from the AMX Group Experience Centre will reach
                  out to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-7"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#dcb87c] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full border-b border-[#fefefe]/30 bg-transparent py-2.5 text-sm text-[#fefefe] placeholder-[#f3efe6]/45 focus:border-[#dcb87c] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#dcb87c] mb-2">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91"
                      className="w-full border-b border-[#fefefe]/30 bg-transparent py-2.5 text-sm text-[#fefefe] placeholder-[#f3efe6]/45 focus:border-[#dcb87c] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#dcb87c] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    className="w-full border-b border-[#fefefe]/30 bg-transparent py-2.5 text-sm text-[#fefefe] placeholder-[#f3efe6]/45 focus:border-[#dcb87c] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#dcb87c] mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Residence preference or questions"
                    className="w-full border-b border-[#fefefe]/30 bg-transparent py-2.5 text-sm text-[#fefefe] placeholder-[#f3efe6]/45 focus:border-[#dcb87c] focus:outline-none resize-none"
                  />
                </div>

                {/* Consent Checkboxes */}
                <div className="space-y-3 pt-2 text-xs text-[#f3efe6]/75">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 accent-[#c69b57]"
                    />
                    <span>
                      I agree to the Terms &amp; Conditions and Privacy Policy
                      of AMX Group Developers Private Limited.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-0.5 accent-[#c69b57]"
                    />
                    <span>
                      I authorize AMX Group representatives to contact me
                      via Call, SMS, WhatsApp or Email under the Channel
                      Communication Policy.
                    </span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="border border-[#dcb87c] bg-[#c69b57] px-8 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#141311] font-medium transition-colors hover:bg-[#dcb87c]"
                  >
                    Send Enquiry —
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSiteVisit}
                    className="inline-flex items-center gap-2 border border-[#fefefe]/35 px-7 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#fefefe] transition-colors hover:border-[#dcb87c] hover:text-[#dcb87c]"
                  >
                    <span>Book a Site Visit</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-[#f3efe6]/85">
            <span>AMX GROUP</span>
            <span>
              A Project by AMX Group Developers Private Limited · GST:
              03AACCG1275G1Z1
            </span>
            <span>
              RERA Registration: PBRERA-SAS81-PR1390-062026 (rera.punjab.gov.in)
            </span>
          </div>

          <p className="text-[11px] leading-relaxed text-[#f3efe6]/55">
            Disclaimer: Architectural renders, specifications, plans and visual
            depictions are artistic impressions for illustrative purposes only
            and do not constitute a legal offer. All dimensions, layouts,
            finishes and amenities are subject to approval by competent
            authorities under RERA Punjab.
          </p>
        </div>
      </div>
    </footer>
  );
}
