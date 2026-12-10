import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

type AppImagePlaceholderProps = {
  label?: string;
  className?: string;
};

export default function AppImagePlaceholder({
  label = "Chưa có ảnh",
  className,
}: AppImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-2 bg-muted p-4 text-center text-muted-foreground",
        className,
      )}
    >
      <ImageOff
        aria-hidden="true"
        className="size-6 shrink-0"
        strokeWidth={1.5}
      />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
