import { useState } from 'react';
import { cx } from '@/lib/utils';

interface BlurImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
}

export function BlurImage({ src, alt, className, style, ...props }: BlurImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={src}
      alt={alt}
      onLoad={() => setLoaded(true)}
      className={cx(className)}
      style={{
        ...style,
        filter: loaded ? 'none' : 'blur(8px)',
        transition: 'filter 0.6s ease',
      }}
      {...props}
    />
  );
}
