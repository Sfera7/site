import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Brand } from "@/lib/ecosystem";
import { assetPath } from "@/lib/site";

export function BrandLogo({
  brand,
  className,
}: {
  brand: Brand;
  className?: string;
}) {
  return (
    <Image
      src={assetPath(brand.logo)}
      alt={`Logo ${brand.name}`}
      width={320}
      height={320}
      className={cn("object-contain", className)}
    />
  );
}
