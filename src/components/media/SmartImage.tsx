import { cn } from "@/lib/utils";

export function imagePath(key: string) {
  return `/assets/photography/${key}.jpg`;
}

export function SmartImage({
  image,
  alt,
  className,
  priority = false,
}: {
  image: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const positioned = className?.includes("absolute") ? "" : "relative";
  return (
    <div className={cn("image-grain overflow-hidden bg-forest-deep", positioned, className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imagePath(image)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="h-full w-full scale-[1.11] object-cover transition-transform duration-700 hover:scale-[1.135]"
      />
    </div>
  );
}
