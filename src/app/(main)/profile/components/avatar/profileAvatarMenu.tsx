import type { MenuProps } from "antd";
import { Camera, Image as ImageIcon } from "lucide-react";

export function createProfileAvatarMenu(
  hasImage: boolean,
  onClick: NonNullable<MenuProps["onClick"]>,
): MenuProps {
  return {
    selectable: false,
    items: [
      ...(hasImage
        ? [
            {
              key: "view",
              icon: <ImageIcon size={16} aria-hidden="true" />,
              label: "Xem ảnh đại diện",
            },
          ]
        : []),
      {
        key: "upload",
        icon: <Camera size={16} aria-hidden="true" />,
        label: hasImage ? "Đổi ảnh đại diện" : "Tải ảnh lên",
      },
    ],
    onClick,
  };
}
