import { CSSProperties, ReactNode, useEffect, useRef, useState } from "react";

type LazyBackgroundProps = {
  src: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  rootMargin?: string;
};

export const LazyBackground = ({
  src,
  className = "",
  style,
  children,
  rootMargin = "300px",
}: LazyBackgroundProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [backgroundImage, setBackgroundImage] = useState<string>();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const loadBackground = () => {
      const image = new Image();
      image.decoding = "async";
      image.src = src;
      image.onload = () => setBackgroundImage(`url(${src})`);
    };

    if (!("IntersectionObserver" in window)) {
      loadBackground();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadBackground();
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [src, rootMargin]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        backgroundImage,
      }}
    >
      {children}
    </div>
  );
};
