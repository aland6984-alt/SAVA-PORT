import Image from "next/image";

export function Logo({ size = 64 }: { size?: number }) {
  return (
    <Image
      src="/images/logo.jpeg"
      alt="SAVA Technical Institute"
      width={size}
      height={size}
      className="logo-img"
      style={{ width: size, height: size }}
      priority
    />
  );
}
