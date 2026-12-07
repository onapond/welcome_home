"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface AlbumSlide {
  id: string;
  title: string;
  date: string;
  image: string;
}

/** 홈 「교회앨범」 칸: 최근 앨범을 한 장씩 보여 주고 아래 점으로 넘긴다(저절로 넘어가지 않는다). */
export default function AlbumSlider({ slides }: { slides: AlbumSlide[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="overflow-hidden">
        <ul
          className="flex transition-transform duration-300 motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <li key={slide.id} className="w-full flex-none" inert={i !== index}>
              <Link href={`/news/gallery/${slide.id}`} className="group block">
                <span className="relative block aspect-[16/9] overflow-hidden bg-bg-warm">
                  <Image src={slide.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                </span>
                <span className="mt-3 block truncate text-lg font-medium text-dark group-hover:text-primary">
                  {slide.title}
                </span>
                <span className="block text-[13px] text-dark-soft">{slide.date}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {slides.length > 1 && (
        <div className="mt-2 flex justify-center">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}번째 앨범: ${slide.title}`}
              aria-pressed={i === index}
              className="flex h-7 w-7 items-center justify-center"
            >
              <span className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-primary" : "bg-line-strong"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
