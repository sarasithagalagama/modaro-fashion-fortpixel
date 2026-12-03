'use client';

import React, { useState } from 'react';
import { ModaroImage } from '@/components/ui/ModaroImage';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-8 lg:py-12">
      <div className="modaro-container">
        <div className="relative grid grid-cols-1 overflow-hidden rounded-2xl bg-[#FAE7DB] lg:grid-cols-12">
          {/* Left Campaign Image */}
          <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[340px]">
            <ModaroImage
              src="/images/campaigns/newsletter-campaign.webp"
              alt="Stylish woman holding minimalist shopping bags in soft peach studio"
              fallbackBg="#FAE7DB"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-[#FAE7DB] to-transparent lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Right Form */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
              MODARO EDIT
            </span>
            <h2 className="mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold leading-tight text-[#171717]">
              Good style.
              <br />
              Great finds.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              Explore the latest edits and seasonal collections.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#D95B12]/30 bg-white/85 p-4 text-sm text-[#171717]">
                <p className="font-semibold text-[#D95B12]">
                  Preview recorded locally
                </p>
                <p className="mt-1 text-xs text-[#525252]">
                  This is a demonstration storefront—no email was transmitted or
                  subscribed to a mailing list.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="flex-1 rounded-full border border-[#E5E5E5] bg-white px-5 py-3 text-sm text-[#171717] placeholder:text-[#626262] focus:border-[#F47721] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}

            <p className="mt-3 text-[11px] text-[#626262]">
              Demonstration form only. No personal data is collected or sent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
