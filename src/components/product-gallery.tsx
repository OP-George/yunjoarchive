import Image from "next/image";

export function ProductGallery({
  image,
  title,
}: {
  image?: string;
  title: string;
}) {
  if (!image) {
    return (
      <div className="flex aspect-square w-full items-center justify-center bg-neutral-50 text-[0.75rem] text-[color:var(--faint)]">
        이미지를 불러올 수 없습니다.
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-neutral-50">
      <Image
        src={image}
        alt={title}
        fill
        className="object-contain"
        sizes="(max-width: 768px) 100vw, 420px"
        priority
      />
    </div>
  );
}
