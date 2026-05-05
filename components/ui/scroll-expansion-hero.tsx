"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

type ScrollExpandMediaProps = {
  mediaType?: "image" | "video";
  mediaSrc: string;
  bgImageSrc?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  scrollToExpand?: string;
  children?: ReactNode;
  className?: string;
};

export default function ScrollExpandMedia({
  mediaType = "image",
  mediaSrc,
  bgImageSrc,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  scrollToExpand = "Posuňte níže",
  children,
  className,
}: ScrollExpandMediaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 0.42], [0.9, 1]);
  const mediaRadius = useTransform(scrollYProgress, [0, 0.42], [26, 0]);
  const mediaInset = useTransform(scrollYProgress, [0, 0.42], ["1rem", "0rem"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.42], [0.68, 0.54]);
  const contentY = useTransform(scrollYProgress, [0, 0.42], [0, -34]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.52], [1, 0.82]);

  return (
    <section
      ref={sectionRef}
      className={cn("relative min-h-[138vh] overflow-visible bg-espresso-900 text-cream-50 md:min-h-[148vh]", className)}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-espresso-900">
        {bgImageSrc ? (
          <Image
            src={bgImageSrc}
            alt=""
            fill
            priority
            className="scale-105 object-cover opacity-30 blur-sm"
            sizes="100vw"
          />
        ) : null}
      </div>

      <div className="sticky top-0 flex min-h-screen items-center justify-center overflow-hidden px-4 py-24 md:px-8">
        <motion.div
          style={
            shouldReduceMotion
              ? { borderRadius: 0 }
              : { scale: mediaScale, borderRadius: mediaRadius, inset: mediaInset }
          }
          className="absolute overflow-hidden shadow-[0_28px_110px_rgba(0,0,0,0.42)]"
        >
          {mediaType === "video" ? (
            <video
              src={mediaSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={mediaSrc}
              alt={title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          )}
          <motion.div
            style={shouldReduceMotion ? { opacity: 0.62 } : { opacity: overlayOpacity }}
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,16,13,0.18)_0%,rgba(28,16,13,0.6)_52%,rgba(28,16,13,0.9)_100%)]"
          />
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-400">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-semibold leading-[1.04] text-balance sm:text-5xl md:text-7xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-cream-100/88 md:text-xl">
              {subtitle}
            </p>
          ) : null}
          {(primaryCta || secondaryCta) ? (
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              {primaryCta ? (
                <a
                  href={primaryCta.href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-burgundy-700 px-6 text-sm font-semibold text-cream-50 shadow-glow transition hover:-translate-y-0.5 hover:bg-burgundy-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  <Phone className="h-5 w-5" />
                  {primaryCta.label}
                </a>
              ) : null}
              {secondaryCta ? (
                <a
                  href={secondaryCta.href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cream-50/22 bg-cream-50/12 px-6 text-sm font-semibold text-cream-50 backdrop-blur transition hover:-translate-y-0.5 hover:bg-cream-50/18 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                >
                  <MapPin className="h-5 w-5" />
                  {secondaryCta.label}
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-cream-50/25 bg-cream-50/12 px-5 py-3 text-sm font-semibold text-cream-50 backdrop-blur">
            <ArrowDown className="h-4 w-4" />
            {scrollToExpand}
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 -mt-[10vh] px-4 pb-16 md:-mt-[34vh] md:px-8 md:pb-24">
        {children}
      </div>
    </section>
  );
}
