import Image, { type ImageProps } from "next/image";

/**
 * Renders Next.js images with a uniform privacy/copyright blur effect
 * and slight overscan scaling to prevent soft transparent edges.
 */
export function BlurredImage({ className = "", alt, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      className={`pointer-events-none select-none blur-md scale-110 ${className}`.trim()}
    />
  );
}
