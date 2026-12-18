type Props = {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  position?: string;
  width?: number;
};

export default function Photo({ name, alt, sizes, eager, position, width = 1400 }: Props) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}.webp ${width}w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
