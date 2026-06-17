import Image from "next/image";

import { cn } from "@/lib/utils";

interface UserAvatarProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function UserAvatar({ className, size = "md" }: UserAvatarProps) {
  const sizeClasses = {
    sm: "h-9 w-9",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border-2 border-white bg-violet-100 shadow-sm",
        sizeClasses[size],
        className,
      )}
    >
      <Image
        src="/avatar/avatar.jpg"
        alt="User avatar"
        fill
        sizes="64px"
        className="object-cover"
        priority
      />
    </div>
  );
}

export default UserAvatar;