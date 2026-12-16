import Image from "next/image";
import type { SitePhoto } from "@/lib/photos";

/**
 * Ảnh chụp thật (public/images, WebP) hiển thị qua next/image:
 * tự sinh srcset AVIF/WebP theo kích thước màn hình, lazy load,
 * khung tỉ lệ cố định chống CLS, caption + credit nguồn tinh tế.
 */
export function PhotoFigure({
  photo,
  className = "",
  imgClassName = "h-48 sm:h-60",
  sizes = "(max-width: 640px) 100vw, 50vw",
  showCaption = true,
  priority = false,
}: {
  photo: SitePhoto;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  showCaption?: boolean;
  /** Chỉ bật cho ảnh là phần tử LCP của trang (tải sớm, fetchpriority=high). */
  priority?: boolean;
}) {
  return (
    <figure className={`double-frame overflow-hidden rounded-[1.6rem] bg-surface ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        className={`block w-full object-cover ${imgClassName}`}
      />
      {showCaption ? (
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 px-4 py-2.5 text-xs text-muted">
          <span className="font-semibold text-ink/80">{photo.caption}</span>
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 hover:text-primary"
          >
            Ảnh: {photo.author} / Pexels
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}
