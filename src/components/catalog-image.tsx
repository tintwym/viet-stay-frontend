import Image, { type ImageProps } from "next/image";

/**
 * Catalog photos may be external links pasted in the admin panel. The image
 * optimizer only accepts local paths, so those load directly from their host.
 */
export default function CatalogImage({ alt, ...props }: ImageProps) {
  const external = typeof props.src === "string" && /^https?:\/\//i.test(props.src);
  return <Image alt={alt} {...props} unoptimized={props.unoptimized || external} />;
}
