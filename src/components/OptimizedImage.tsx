import { ImgHTMLAttributes } from "react";

type OptimizedImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  priority?: boolean;
};

export const OptimizedImage = ({
  src,
  alt,
  priority = false,
  className,
  ...props
}: OptimizedImageProps) => (
  <img
    src={src}
    alt={alt}
    className={className}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    fetchPriority={priority ? "high" : "auto"}
    {...props}
  />
);
