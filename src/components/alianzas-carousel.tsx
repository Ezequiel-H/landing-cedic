"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const AUTO_ADVANCE_MS = 4500;

type CarouselItem = {
  src: string;
  alt: string;
};

function buildAltFromUrl(url: string): string {
  const parsed = url.split("/").pop() ?? "alianza";
  const name = parsed.split(".")[0].replaceAll("%20", " ").replaceAll("-", " ");
  return name.length > 0 ? name : "alianza";
}

export function AlianzasCarousel({ items }: { items: CarouselItem[] }) {
  const [index, setIndex] = useState(0);
  const total = items.length;

  const safeItems = useMemo(() => (items.length > 0 ? items : []), [items]);

  useEffect(() => {
    if (safeItems.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % safeItems.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [safeItems.length]);

  if (safeItems.length === 0) {
    return null;
  }

  const current = safeItems[index];

  const prev = () => setIndex((currentIndex) => (currentIndex - 1 + total) % total);
  const next = () => setIndex((currentIndex) => (currentIndex + 1) % total);

  return (
    <section className="relative mt-5 h-[230px] border-b border-[#e5e5e5]">
      <button
        type="button"
        aria-label="Anterior"
        onClick={prev}
        className="absolute left-2 top-[95px] z-10 text-[34px] leading-none text-[#bfbfbf] sm:left-[26px]"
      >
        &#8249;
      </button>

      <div className="flex h-full flex-col items-center justify-center">
        <Image
          key={current.src}
          src={current.src}
          alt={buildAltFromUrl(current.alt)}
          width={321}
          height={170}
          unoptimized
          priority
          className="h-[82px] w-auto object-contain"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-[8px] px-10 sm:px-16">
          {safeItems.map((item, dotIndex) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Ir al slide ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className={`h-[4px] w-[4px] rounded-full ${
                dotIndex === index ? "bg-[#4b4b4b]" : "bg-[#a9a9a9]"
              }`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Siguiente"
        onClick={next}
        className="absolute right-2 top-[95px] z-10 text-[34px] leading-none text-[#bfbfbf] sm:right-[26px]"
      >
        &#8250;
      </button>
    </section>
  );
}
