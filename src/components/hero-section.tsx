"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

export function HeroSection() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[82svh] max-h-[760px] min-h-[480px] w-full overflow-hidden bg-neutral-100"
      >
        <Image
          src={site.heroImageSrc}
          alt={site.heroImageAlt}
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/40 to-transparent" />
      </motion.div>

      <p className="px-5 py-10 text-center text-[0.82rem] tracking-[0.02em] text-[color:var(--muted)] sm:py-14">
        {site.heroTagline}
      </p>
    </section>
  );
}
