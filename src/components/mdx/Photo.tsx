import Image from "next/image";
import { getImage, getImagePosition } from "@/assets/images";

type Props = {
  /** Image key from src/assets/images/index.ts */
  image: string;
  alt: string;
  caption?: string;
};

/** A photo inside a post, e.g. <Photo image="heated-blanket-sofa" alt="..." caption="..." />. */
export function Photo({ image, alt, caption }: Props) {
  const img = getImage(image);
  const portrait = img.height > img.width;
  return (
    <figure className="not-prose my-8">
      <div
        className={`relative overflow-hidden rounded-3xl bg-sand shadow-soft ${
          portrait ? "mx-auto aspect-[9/16] w-full max-w-[520px]" : "aspect-[4/5] sm:aspect-[4/3]"
        }`}
      >
        <Image
          src={img}
          alt={alt}
          fill
          placeholder="blur"
          sizes="(max-width: 768px) 92vw, 720px"
          className="object-cover"
          style={{ objectPosition: getImagePosition(image) }}
        />
      </div>
      {caption && <figcaption className="mt-2 px-1 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
