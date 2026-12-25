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
  "yunjoarchive의 대표 라인으로 파스텔 톤의 부드럽고 여린 느낌의 제품들이 주를 이룹니다. 특별한 유약 레시피를 사용하며, 심플하면서도 어디든 잘 어울리는 세련된 미감을 선사합니다.";

const LIMITED =
  "단 하나씩만 제작되는 원 앤 온리 제품으로 유니크한 희소가치를 지니고 있으며, 작고 귀여운 제품들이 주를 이룹니다. 시그니처 라인과는 다른 소지를 사용하거나 여러 질감의 유약을 이용하여 시각적, 촉각적 즐거움을 선사합니다.";

export type AboutProduct = {
  title: string;
  category: string;
  imageSrc: string;
  href: string;
};

function ProductCaption({ product }: { product: AboutProduct }) {
  return (
    <div className="mt-4 space-y-1 text-center">
      <p className="text-[0.68rem] lowercase tracking-widest text-[color:var(--faint)]">
        {product.category}
      </p>
      <p className="text-[0.88rem] font-medium tracking-tight text-foreground">
        {product.title}
      </p>
    </div>
  );
}

export function AboutContent({
  lotus,
  plate,
  beach,
  mug,
  bowl,
  vase,
}: {
  lotus: AboutProduct;
  plate: AboutProduct;
  beach: AboutProduct;
  mug: AboutProduct;
  bowl: AboutProduct;
  vase: AboutProduct;
}) {
  const gallery = [lotus, beach];
  const pair = [mug, bowl];

  return (
    <>
      <section className="w-full bg-neutral-50">
        <Image
          src="/namecard.jpg"
          alt="yunjoarchive — 덜 완벽하고 단순하며 본질적인 것"
          width={1920}
          height={1080}
          priority
          className="h-auto w-full"
          sizes="100vw"
        />
      </section>

      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          className="space-y-8 md:pt-4"
        >
          <p className="max-w-sm text-[0.82rem] leading-[2] text-[color:var(--muted)]">
            {ABOUT}
          </p>
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-[0.82rem] tracking-[0.08em] text-foreground">
                Signature Line
              </h2>
              <p className="text-[0.82rem] leading-[2] text-[color:var(--muted)]">
                {SIGNATURE}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-[0.82rem] tracking-[0.08em] text-foreground">
                Limited Line
              </h2>
              <p className="text-[0.82rem] leading-[2] text-[color:var(--muted)]">
                {LIMITED}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 md:aspect-[5/6]">
            <Image
              src={lotus.imageSrc}
              alt={lotus.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <Link href={plate.href} className="relative block aspect-[3/2] overflow-hidden bg-neutral-100">
            <Image
              src={plate.imageSrc}
              alt={plate.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1152px"
            />
          </Link>
          <ProductCaption product={plate} />
        </motion.div>
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-6xl grid-cols-1 gap-10 px-5 sm:mt-24 sm:px-8 md:grid-cols-2 md:gap-8">
        {gallery.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          >
            <Link href={item.href} className="relative block aspect-[4/5] overflow-hidden bg-neutral-100">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Link>
            <ProductCaption product={item} />
          </motion.div>
        ))}
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-5 sm:mt-24 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {pair.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            >
              <Link href={item.href} className="relative block aspect-square overflow-hidden bg-neutral-100">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </Link>
              <ProductCaption product={item} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-full max-w-6xl px-5 pb-20 sm:mt-24 sm:px-8 sm:pb-28">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <Link href={vase.href} className="relative block aspect-[16/10] overflow-hidden bg-neutral-100">
            <Image
              src={vase.imageSrc}
              alt={vase.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1152px"
            />
          </Link>
          <ProductCaption product={vase} />
        </motion.div>
      </section>
    </>
  );
}
