'use client';

import Image from 'next/image';

export default function HeroPhoto({ src, alt, className = 'object-cover object-center' }) {
  return (
    <figure className="relative aspect-[3/2] overflow-hidden rounded-xl shadow-[0_18px_50px_rgba(30,20,70,0.12)]">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        className={className}
        sizes="(max-width: 1024px) 100vw, 720px"
      />
    </figure>
  );
}
