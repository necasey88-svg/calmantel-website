"use client";

import Image from "next/image";
import { useState } from "react";

export default function InstallationPhotoCarousel({
  label,
  photos,
}: {
  label: string;
  photos: readonly [
    { src: string; alt: string; caption?: string },
    ...{ src: string; alt: string; caption?: string }[],
  ];
}) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function step(direction: number) {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  }

  const buttonClass =
    "min-h-11 rounded-full border border-current px-4 text-sm hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <section aria-label={label} aria-roledescription="carousel" className="min-w-0">
      <figure className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black/10">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-contain"
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
        />
      </figure>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={() => step(-1)} className={buttonClass}>
          Previous
        </button>
        <p aria-live="polite" aria-atomic="true" className="text-sm">
          {photo.caption && <span>{photo.caption} · </span>}
          {index + 1} of {photos.length}
        </p>
        <button type="button" onClick={() => step(1)} className={buttonClass}>
          Next
        </button>
      </div>
    </section>
  );
}
