"use client";

import type { MouseEvent, ReactNode } from "react";
import { copyAndAnnounce } from "./CopyToast";

/**
 * Bọc danh sách mẫu/ký hiệu render ở server: mọi nút có `data-copy`
 * bên trong được copy khi bấm. Nội dung vẫn là HTML tĩnh (SEO), client
 * chỉ thêm 1 trình xử lý click.
 */
export function CopyArea({ children, className }: { children: ReactNode; className?: string }) {
  function onClick(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as HTMLElement).closest<HTMLElement>("[data-copy]");
    if (button) void copyAndAnnounce(button.dataset.copy ?? "");
  }
  return (
    <div onClick={onClick} className={className}>
      {children}
    </div>
  );
}
