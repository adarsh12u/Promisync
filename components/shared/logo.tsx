import { useId } from "react";

export function Logo({ size = 34 }: { size?: number }) {
  // Unique per logo: a hidden copy must not break the gradients of a visible one.
  const id = useId();

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox="395 87 440 440"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`${id}-bg`} gradientUnits="userSpaceOnUse" x1="395" y1="87" x2="835" y2="527"><stop offset="0" stopColor="#00786F"/><stop offset="0.5" stopColor="#005C55"/><stop offset="1" stopColor="#00443F"/></linearGradient>
          <linearGradient id={`${id}-arm`} gradientUnits="userSpaceOnUse" x1="529" y1="139" x2="627" y2="330"><stop offset="0.056" stopColor="#fddc15"/><stop offset="0.278" stopColor="#febf0f"/><stop offset="0.500" stopColor="#fe9a03"/><stop offset="0.722" stopColor="#fe6e01"/><stop offset="0.944" stopColor="#fd3b01"/></linearGradient>
          <linearGradient id={`${id}-bowl`} gradientUnits="userSpaceOnUse" x1="624" y1="316" x2="694" y2="386"><stop offset="0.056" stopColor="#fc9903"/><stop offset="0.278" stopColor="#fe8901"/><stop offset="0.500" stopColor="#fe7901"/><stop offset="0.722" stopColor="#fe6e01"/><stop offset="0.944" stopColor="#fd6403"/></linearGradient>
          <linearGradient id={`${id}-low`} gradientUnits="userSpaceOnUse" x1="578" y1="235" x2="635" y2="346"><stop offset="0.056" stopColor="#fed20e"/><stop offset="0.278" stopColor="#feb105"/><stop offset="0.500" stopColor="#fe8d02"/><stop offset="0.722" stopColor="#fe6901"/><stop offset="0.944" stopColor="#fc5002"/></linearGradient>
        </defs>
        <rect x="395" y="87" width="440" height="440" rx="110" fill={`url(#${id}-bg)`}/>
        <path d="M462 164H684C712.8 164 738.2 175.9 756.1 195.2L761 206C762 250 740 295 693 308L690 305C707 298 717 283 717 264C717 239 697 221 670 221H532Q518 221 510 213Z" fill={`url(#${id}-arm)`}/>
        <path d="M756.1 195.2C772.9 213.3 783 237.8 783 265C783 322 731 368 665 368H565L629 315Q638 308 650 308H670C677 308 684 307 690 305C735 290 757 247 756.1 195.2Z" fill={`url(#${id}-bowl)`}/>
        <path d="M663 257H555C496 257 447 300 447 352V450L531 382C534 344 560 315 598 293Z" fill={`url(#${id}-low)`}/>
      </svg>
      <span className="font-heading text-xl font-semibold leading-7 tracking-tight text-text-primary">
        Promi<span className="text-brand-primary">sync</span>
      </span>
    </span>
  );
}
