import sizesByPath from "../data/imageSizes.json";
export default function SiteImage({
  src,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 40vw",
  loading = "lazy",
  alt = "",
  ...props
}) {
  const [width, height] = sizesByPath[src] || [];
  const small = src?.replace(/\.webp$/, "-small.webp");
  const responsive = small !== src && sizesByPath[small];
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      srcSet={
        responsive
          ? `${small} ${sizesByPath[small][0]}w, ${src} ${width}w`
          : undefined
      }
      sizes={responsive ? sizes : undefined}
      {...props}
    />
  );
}
