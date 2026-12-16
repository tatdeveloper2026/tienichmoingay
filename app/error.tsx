"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button, buttonLinkClass } from "@/components/ui/primitives";

/**
 * Route error boundary. Shows a friendly message only — never stack
 * traces or debug details in production.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Report to an error tracker here when one is integrated.
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto max-w-2xl py-10 text-center">
      <h1 className="text-3xl font-extrabold">Đã xảy ra lỗi</h1>
      <p className="mt-3 leading-7 text-muted">
        Trang tạm thời không tải được. Bạn thử tải lại, hoặc quay về trang chủ
        để tiếp tục tra cứu lịch.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={reset}>
          Thử lại
        </Button>
        <Link href="/" className={buttonLinkClass("secondary")}>
          Về trang chủ
        </Link>
      </div>
    </section>
  );
}
