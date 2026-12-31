import Image from "next/image";
import { profile } from "../data/profile";

export function BrandMark({ size, prioritize = false }: { size: number; prioritize?: boolean }) {
  return (
    <Image
      className="brand-mark"
      src={profile.logo.src}
      alt=""
      width={size}
      height={size}
      loading="eager"
      fetchPriority={prioritize ? "high" : undefined}
    />
  );
}
