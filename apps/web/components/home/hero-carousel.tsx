"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Minus,
  Plus,
} from "lucide-react";
import { heroSlides } from "@/config/hero";
import type { HeroSlide } from "@/config/hero";
import { cn } from "@/lib/utils/cn";

const transition = {
  type: "spring",
  damping: 24,
  stiffness: 200,
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    scale: 0.98,
    transition,
  }),
};

export function HeroCarousel() {
  const slides = useMemo(() => heroSlides, []);
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const index = wrap(0, slides.length, page);

  const paginate = useCallback(
    (newDirection: number) => {
      setPage(([prev]) => [prev + newDirection, newDirection]);
    },
    [setPage],
  );

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      paginate(1);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [paginate, isPaused]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } },
  ) => {
    const swipe = swipePower(info.offset.x, info.velocity.x);
    if (swipe < -10) {
      paginate(1);
    } else if (swipe > 10) {
      paginate(-1);
    }
  };

  return (
    <section className="relative">
      <div className="relative mx-auto h-[520px] max-w-[1440px] overflow-hidden rounded-[48px] bg-slate-900 text-white shadow-[0_60px_120px_-60px_rgba(15,23,42,0.65)]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 flex h-full"
          >
            <SlideContent slide={slides[index]} />
          </motion.div>
        </AnimatePresence>

        <ControlPanel
          index={index}
          slides={slides}
          onPrev={() => paginate(-1)}
          onNext={() => paginate(1)}
          isPaused={isPaused}
          onTogglePause={() => setIsPaused((prev) => !prev)}
        />
      </div>
    </section>
  );
}

function SlideContent({ slide }: { slide: HeroSlide }) {
  const textColor =
    slide.tone === "light" ? "text-slate-900" : "text-white";

  return (
    <>
      <div className="relative flex w-full flex-col justify-between lg:flex-row">
        <div
          className={cn(
            "flex w-full flex-col gap-8 px-8 py-10 sm:px-12 md:px-16 lg:w-[45%] lg:py-14",
            textColor,
          )}
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-accent">
              <Plus className="h-3 w-3" />
            </span>
            {slide.eyebrow}
          </div>
          <div className="space-y-6">
            <h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
              {slide.title}
            </h1>
            <p className="max-w-xl text-base text-slate-200/90 lg:text-lg">
              {slide.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:bg-accent hover:text-slate-900"
            >
              {slide.ctaLabel}
            </Link>
            {slide.secondaryCtaHref && slide.secondaryCtaLabel && (
              <Link
                href={slide.secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] transition hover:border-white hover:bg-white/10"
              >
                {slide.secondaryCtaLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="relative hidden flex-1 lg:block">
          <Image
            src={slide.media.desktop}
            alt={slide.media.alt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-950/20 to-slate-950/70" />
        </div>
      </div>

      <div className="relative h-full w-full lg:hidden">
        <Image
          src={slide.media.mobile}
          alt={slide.media.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-slate-950/10" />
      </div>
    </>
  );
}

function ControlPanel({
  index,
  slides,
  onPrev,
  onNext,
  isPaused,
  onTogglePause,
}: {
  index: number;
  slides: HeroSlide[];
  onPrev: () => void;
  onNext: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex w-full items-center justify-between px-6 pb-6 sm:px-10">
      <div className="pointer-events-auto flex items-center gap-4 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition hover:border-white hover:bg-white/10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={isPaused ? "Resume autoplay" : "Pause autoplay"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition hover:border-white hover:bg-white/10"
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition hover:border-white hover:bg-white/10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="pointer-events-auto hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md sm:flex">
        {slides.map((slide, slideIndex) => {
          const isActive = slideIndex === index;
          return (
            <button
              key={slide.id}
              type="button"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-xs uppercase tracking-[0.3em] transition hover:border-white hover:bg-white/10",
                isActive && "bg-white text-slate-900",
              )}
              onClick={() => {
                const direction = slideIndex > index ? 1 : -1;
                const steps = Math.abs(slideIndex - index);
                for (let i = 0; i < steps; i += 1) {
                  onNextOrPrev(direction, onNext, onPrev);
                }
              }}
              aria-label={`Go to slide ${slideIndex + 1}`}
            >
              {isActive ? <Minus className="h-4 w-4" /> : slideIndex + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function onNextOrPrev(direction: number, onNext: () => void, onPrev: () => void) {
  if (direction > 0) onNext();
  else onPrev();
}

function swipePower(offset: number, velocity: number) {
  return Math.abs(offset) * velocity;
}

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return (((value - min) % range) + range) % range + min;
}

