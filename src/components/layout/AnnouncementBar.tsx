'use client';

import React, { useEffect, useState } from 'react';
import { Sparkles, Compass, Layers } from 'lucide-react';

const MESSAGES = [
  { text: 'Discover the new season.', Icon: Sparkles },
  { text: 'Find your everyday essentials.', Icon: Compass },
  { text: 'Explore the latest collections.', Icon: Layers },
];

export function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const ActiveIcon = MESSAGES[activeIndex].Icon;

  return (
    <div className="bg-[#F47721] text-white text-xs font-medium tracking-wide">
      <div className="modaro-container flex h-8 items-center justify-center md:justify-between">
        {/* Mobile: single rotating message */}
        <div className="flex items-center gap-2 md:hidden">
          <ActiveIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{MESSAGES[activeIndex].text}</span>
        </div>

        {/* Desktop: 3 balanced messages */}
        <div className="hidden w-full items-center justify-between md:flex">
          {MESSAGES.map(({ text, Icon }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
