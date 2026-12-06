import Image from "next/image";
import { asset } from "@/lib/assetPath";

/** Renders a local public image or a full https URL from the live site. */
export function CoverPhoto({
  image,
  alt,
  priority = false,
  sizes,
}: {
  image: string;
  alt: string;
  priority?: boolean;
  sizes: string;
}) {
  const remote = image.startsWith("http");
  return (
    <Image
      src={remote ? image : asset(image)}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      unoptimized={remote}
      referrerPolicy="no-referrer"
      className="object-cover"
    />
  );
}
