import { cn } from "@/lib/utils";

interface ThreadsLogoProps {
  className?: string;
  size?: number;
}

export function ThreadsLogo({ className, size = 24 }: ThreadsLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.473 12.01v-.017c.027-3.579.877-6.433 2.522-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.594 12c.022 3.086.713 5.496 2.051 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.689-2.044 1.6-1.707 1.979-4.209 1.978-6.053-.004-.344-.027-.671-.067-.99H12.19v-1.76H22.06c.088.727.132 1.468.132 2.219 0 2.57-.515 5.067-2.239 6.964-1.908 2.116-4.643 3.038-7.762 2.983z" />
    </svg>
  );
}

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  xs: "w-6 h-6",
  sm: "w-8 h-8",
  md: "w-9 h-9",
  lg: "w-10 h-10",
};

export function Avatar({ src, alt = "avatar", size = "md", className }: AvatarProps) {
  return (
    <div
      className={cn(
        "rounded-full overflow-hidden flex-shrink-0 bg-[#2d2d2d]",
        sizeMap[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#3a3a3a] to-[#1a1a1a]" />
      )}
    </div>
  );
}
