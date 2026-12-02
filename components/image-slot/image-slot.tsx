import { IMAGE_SLOTS } from "@/data/site";

type ImageSlotProps = {
  slot: string;
  caption: string;
  className?: string;
  priority?: boolean;
};

const isVideoSrc = (src: string): boolean => /\.mp4($|\?)/i.test(src);

export const ImageSlot = ({
  slot,
  caption,
  className = "",
  priority = false,
}: ImageSlotProps): React.ReactElement => {
  const src = IMAGE_SLOTS[slot] ?? "";
  const isVideo = Boolean(src) && isVideoSrc(src);

  return (
    <figure className={`ph ${className}`.trim()} data-slot={slot}>
      {src && isVideo ? (
        <video
          src={src}
          aria-label={caption}
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
        />
      ) : null}
      {src && !isVideo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={caption} loading={priority ? "eager" : "lazy"} />
      ) : null}
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
