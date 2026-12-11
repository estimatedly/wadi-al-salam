import { assetPath } from "@/lib/site";
import { images, type ImageId } from "@/lib/images";

export function Photo({
  id,
  alt,
  className,
  priority = false,
}: {
  id: ImageId;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const image = images[id];
  return (
    <img
      src={assetPath(`/images/${image.file}`)}
      alt={alt}
      width={image.width}
      height={image.height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
