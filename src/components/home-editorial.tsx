"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};

const ABOUT =
  "yunjoarchive는 여유와 빈틈 있는 일상을 지향하며, 당신의 일상에 가장 가까이 닿을 정직하고 질 좋은 물건만을 만듭니다. 이 제품이 당신의 하루에 스며들어 소중한 경험의 일부가 되기를 바랍니다.";

const SIGNATURE =
  "파스텔 톤의 부드럽고 여린 느낌의 제품들이 주를 이룹니다. 특별한 유약 레시피를 사용하며, 심플하면서도 어디든 잘 어울리는 세련된 미감을 선사합니다.";

const LIMITED =
  "단 하나씩만 제작되는 원 앤 온리 제품으로, 작고 귀여운 제품들이 주를 이룹니다. 시각적, 촉각적 즐거움을 선사합니다.";

export function HomeEditorial() {
  return (
    <section id="about" className="scroll-mt-24 px-5 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
            <Image
              src="/namecard.jpg"
              alt="yunjoarchive"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <p className="mt-5 text-center text-[0.78rem] tracking-[0.08em] text-foreground">
            [ about ]
          </p>
          <p className="mx-auto mt-4 max-w-md text-center text-[0.75rem] leading-[1.9] text-[color:var(--muted)]">
            {ABOUT}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <Link href="/shop" className="relative block aspect-square overflow-hidden bg-neutral-100">
            <Image
              src={`/products/images/${encodeURIComponent("연잎")}.jpg`}
              alt="lotus leaf"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
          <p className="mt-5 text-center text-[0.78rem] tracking-[0.08em] text-foreground">
            [ shop ]
          </p>
        </motion.div>
      </div>

      <div className="mx-auto mt-16 grid w-full max-w-6xl grid-cols-1 gap-12 md:mt-24 md:grid-cols-2 md:gap-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <Link
            href="/shop?category=Object"
            className="relative block aspect-[4/3] overflow-hidden bg-neutral-100"
          >
            <Image
              src={`/products/images/${encodeURIComponent("미니 화병")}.jpg`}
              alt="mini vase"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
          <p className="mt-5 text-center text-[0.78rem] tracking-[0.08em] text-foreground">
            [ signature ]
          </p>
          <p className="mx-auto mt-4 max-w-md text-center text-[0.75rem] leading-[1.9] text-[color:var(--muted)]">
            {SIGNATURE}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <Link
            href="/shop?category=Object"
            className="relative block aspect-square overflow-hidden bg-neutral-100"
          >
            <Image
              src={`/products/images/${encodeURIComponent("여름 바다")}.jpg`}
              alt="summer beach"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </Link>
          <p className="mt-5 text-center text-[0.78rem] tracking-[0.08em] text-foreground">
            [ limited ]
          </p>
          <p className="mx-auto mt-4 max-w-md text-center text-[0.75rem] leading-[1.9] text-[color:var(--muted)]">
            {LIMITED}
          </p>
        </motion.div>
      </div>

    </section>
  );
}
