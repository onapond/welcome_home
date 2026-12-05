"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export interface HomeSlide {
  /** 이미 mediaUrl()로 풀어 쓴 주소. null이면 「사진 준비 중」 자리표시(alt를 이름으로 보인다) */
  imageUrl: string | null;
  alt: string;
  /** 글귀가 그림 안에 들어 있는 장(표어 배너) — 위에 표어 글을 얹지 않고 그림 전체가 보이게 둔다 */
  artwork?: boolean;
}

export interface HomeSliderProps {
  slides: HomeSlide[];
  headline: string;
  lines: string[];
}

const INTERVAL_MS = 5000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * 홈 첫 화면의 넓은 사진 슬라이더(벧엘교회 참고, 12/4 교회 선택 1번).
 * 사진 장에는 표어와 문구를 얹고, 표어 배너처럼 글귀가 그림에 들어 있는 장은 그림만 보인다.
 * 자동 전환은 마우스 올림 · 키보드 포커스에서 잠시 멈추고, 멈춤 단추로 멈추거나 다시 시작한다(WCAG 2.2.2).
 * 단추로 「다시 시작」을 고르면 포커스 · 마우스가 슬라이더 위에 있어도 넘어간다
 * (포커스와 마우스가 모두 떠나면 다시 「올리면 잠시 멈춤」으로 돌아간다. 「멈춤」은 떠나도 유지).
 * 움직임 줄이기 설정에서는 자동으로 넘기지 않고, 그래서 멈춤 단추도 내지 않는다.
 * 사진은 보여 준 장과 그 다음 장만 그린다 — 모든 장이 같은 자리라 lazy 로딩으로는 미뤄지지 않는다.
 */
export default function HomeSlider({ slides, headline, lines }: HomeSliderProps) {
  const [current, setCurrent] = useState(0);
  // 사진을 그릴 장: 보여 준 장과 그 다음 장(마지막 다음은 첫 장)
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0, 1 % slides.length]));
  // null = 단추를 안 누름(마우스 · 포커스에서 잠시 멈춤), true = 멈춤, false = 다시 시작(계속 넘김)
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const paused = reducedMotion || (userPaused ?? (hovered || focused));

  const go = useCallback(
    (i: number) => {
      setCurrent(i);
      setLoaded((prev) => {
        const nextIndex = (i + 1) % slides.length;
        return prev.has(i) && prev.has(nextIndex) ? prev : new Set([...prev, i, nextIndex]);
      });
    },
    [slides.length],
  );
  const next = useCallback(() => go((current + 1) % slides.length), [go, current, slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(next, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [next, paused, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="교회 사진"
      className="relative h-[clamp(280px,32vw,520px)] w-full overflow-hidden bg-dark"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        if (!focused && userPaused === false) setUserPaused(null);
      }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setFocused(false);
        if (!hovered && userPaused === false) setUserPaused(null);
      }}
    >
      {/* 모든 장을 그려 두고 투명도로 바꾼다 — JS가 없어도 첫 장은 보인다 */}
      {slides.map((slide, i) => (
        <div
          key={`${slide.imageUrl ?? "empty"}-${i}`}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          {!loaded.has(i) && i !== current ? null : slide.artwork && slide.imageUrl ? (
            <>
              {/* 좁은 화면에서는 긴 배너가 잘리지 않게 그림 전체를 두고, 남는 위아래는 같은 그림을 흐리게 깐다 */}
              <Image
                src={slide.imageUrl}
                alt=""
                fill
                sizes="100vw"
                className="scale-110 object-cover blur-xl md:hidden"
                aria-hidden
              />
              <Image
                src={slide.imageUrl}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-contain md:object-cover md:object-[85%_50%]"
              />
            </>
          ) : !slide.imageUrl ? (
            // 사진을 비운 장: 이름과 「사진 준비 중」 안내만 보인다(표어 문구를 얹지 않아 겹치지 않는다)
            <ImagePlaceholder
              label={`${slide.alt} — 사진 준비 중`}
              className="absolute inset-0 aspect-auto rounded-none"
            />
          ) : (
            <>
              <Image
                src={slide.imageUrl}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
                <p className="text-[clamp(1.75rem,5vw,4rem)] font-bold leading-tight">{headline}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/90 md:mt-5 md:text-xl">
                  {lines.map((line, j) => (
                    <span key={j} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </>
          )}
        </div>
      ))}

      {slides.length > 1 && (
        // 아래쪽에 옅은 어둠을 깔아 밝은 사진 · 표어 그림 위에서도 막대가 보이게 한다(상자 없이)
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent"
        />
      )}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 md:bottom-6">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused(!paused)}
              aria-label={paused ? "사진 자동 넘김 다시 시작" : "사진 자동 넘김 멈추기"}
              className="mr-1 flex h-7 w-7 items-center justify-center text-white/85 drop-shadow hover:text-white"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              )}
            </button>
          )}
          {slides.map((slide, i) => (
            // 누르는 칸은 넉넉하게, 보이는 막대는 작게(벧엘 식 짧은 막대)
            <button
              key={`${slide.imageUrl ?? "empty"}-${i}`}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1}번째 사진 보기`}
              aria-current={i === current ? "true" : undefined}
              // 단추 폭은 고정 — 지금 장의 막대가 길어져도 다른 단추가 움직이지 않는다
              className="flex h-7 w-9 items-center justify-center"
            >
              <span
                // 지금 장은 색과 함께 길이로도 구분한다
                className={`block h-1 shadow-[0_0_2px_rgba(0,0,0,0.6)] transition-all duration-300 motion-reduce:transition-none ${i === current ? "w-8" : "w-5"}`}
                style={{
                  backgroundColor: i === current ? "var(--color-secondary)" : "rgba(255,255,255,0.75)",
                }}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
