"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ActionLink } from "@/components/site";
import { useScopedI18n } from "@/locales/client";

export function Hero() {
  const heroT = useScopedI18n("home.hero");

  return (
    <section className="relative isolate flex h-[calc(100svh-5rem)] items-center overflow-hidden border-b border-white/15">
      <Image
        src="/images/hero image.jpg"
        alt={heroT("imageAlt")}
        fill
        priority
        className="-z-20 object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-5xl text-[clamp(2.25rem,6.3vw,5.25rem)] font-bold leading-[1.02] tracking-[-0.05em] text-white text-balance"
          >
            <span className="block">{heroT("tagline.train")},</span>
            <span className="block text-white/80">{heroT("tagline.create")},</span>
            <span className="block">{heroT("tagline.connect")}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <ActionLink href="/services">
              {heroT("cta.startups")}
            </ActionLink>

            <ActionLink href="/talent-4-startups" variant="outline">
              {heroT("cta.hireTalent")}
            </ActionLink>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
