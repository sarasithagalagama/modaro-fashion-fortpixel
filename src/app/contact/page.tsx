'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="modaro-container py-10 lg:py-14">
      <div className="mx-auto max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D95B12]">
          CUSTOMER ASSISTANCE
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
          Contact
        </h1>
        <p className="mt-3 text-sm text-[#525252]">
          MODARO is an independent fashion e-commerce concept by FortPixel. This
          contact form is a demonstration interface and does not transmit
          messages externally.
        </p>

        {sent ? (
          <div className="mt-8 rounded-xl border border-[#D95B12]/30 bg-[#FAE7DB]/40 p-6 text-sm text-[#171717]">
            <p className="font-bold text-[#D95B12]">Preview recorded</p>
            <p className="mt-1 text-[#525252]">
              No message was sent. Thank you for exploring the MODARO concept.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-8 space-y-4 rounded-xl border border-[#E5E5E5] p-6"
          >
            <div>
              <label className="block text-xs font-semibold text-[#171717]">
                Name
              </label>
              <input
                type="text"
                required
                className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]">
                Email
              </label>
              <input
                type="email"
                required
                className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]">
                Message
              </label>
              <textarea
                rows={4}
                required
                className="mt-1 w-full rounded-lg border border-[#E5E5E5] px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#F47721] px-7 py-3 text-sm font-semibold text-white hover:bg-[#D95B12]"
            >
              Preview Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
