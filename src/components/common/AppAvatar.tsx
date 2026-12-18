"use client";

import { Avatar } from "antd";
import type { ComponentProps } from "react";

const toneClasses = {
  muted: "bg-muted! text-muted-foreground!",
  accent: "bg-accent! text-accent-foreground!",
};

type AppAvatarProps = ComponentProps<typeof Avatar> & {
  name?: string;
  tone?: keyof typeof toneClasses;
};

export default function AppAvatar({
  src,
  name,
  tone,
  alt = "",
  className,
  children,
  ...props
}: AppAvatarProps) {
  const imageSrc = typeof src === "string" ? src.trim() || undefined : src;
  const fallbackLetter = name
    ? Array.from(name.trim())[0]?.toUpperCase() || "?"
    : undefined;

  return (
    <Avatar
      {...props}
      src={imageSrc}
      alt={alt}
      className={["shrink-0", tone && toneClasses[tone], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children ?? fallbackLetter}
    </Avatar>
  );
}
