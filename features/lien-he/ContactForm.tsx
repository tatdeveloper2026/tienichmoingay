"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/seo/site";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validation/schemas";
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
} from "@/components/ui/primitives";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

/**
 * Contact form with Zod validation. Nothing is stored or sent to a
 * server: submitting opens the visitor's mail client (mailto) and the
 * message can also be copied. No personal data leaves the browser
 * except through the visitor's own email app.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);
  const [addressCopied, setAddressCopied] = useState<"idle" | "ok" | "fail">("idle");

  function update(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setReady(false);
  }

  function validate(): ContactFormValues | null {
    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactFormValues | undefined;
        if (field && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return null;
    }
    setErrors({});
    return parsed.data;
  }

  function composeBody(data: ContactFormValues): string {
    return `${data.message}\n\n— ${data.name} (${data.email})`;
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = validate();
    if (!data) return;
    const href =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(data.subject)}` +
      `&body=${encodeURIComponent(composeBody(data))}`;
    setReady(true);
    window.location.href = href;
  }

  async function copyMessage() {
    const data = validate();
    if (!data) return;
    try {
      await navigator.clipboard.writeText(
        `Tiêu đề: ${data.subject}\n\n${composeBody(data)}`,
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setAddressCopied("ok");
    } catch {
      // In-app browsers often block the clipboard: the address stays
      // visible and selectable instead of claiming it was copied.
      setAddressCopied("fail");
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-name">Họ tên</Label>
            <Input
              id="contact-name"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
            <FieldError message={errors.name} />
          </div>
          <div>
            <Label htmlFor="contact-email">Email của bạn</Label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
            />
            <FieldError message={errors.email} />
          </div>
        </div>
        <div>
          <Label htmlFor="contact-subject">Tiêu đề</Label>
          <Input
            id="contact-subject"
            value={values.subject}
            onChange={(e) => update("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
          />
          <FieldError message={errors.subject} />
        </div>
        <div>
          <Label htmlFor="contact-message">Nội dung</Label>
          <textarea
            id="contact-message"
            rows={6}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            maxLength={1500}
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-base placeholder:text-muted sm:text-sm"
            placeholder="Góp ý, báo lỗi dữ liệu lịch, hoặc đề xuất tiện ích mới…"
          />
          <FieldError message={errors.message} />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button type="submit">Gửi qua email</Button>
          <Button type="button" variant="secondary" onClick={copyMessage}>
            {copied ? "Đã sao chép ✓" : "Sao chép nội dung"}
          </Button>
        </div>
        <p className="text-xs leading-5 text-muted">
          Form không lưu dữ liệu trên website. Bấm gửi sẽ mở ứng dụng email
          của bạn để gửi tới {CONTACT_EMAIL}.
        </p>
        {ready ? (
          <div role="status" className="rounded-2xl border border-line bg-ivory p-4 text-sm leading-6">
            <p className="font-semibold">Đang mở ứng dụng email…</p>
            <p className="mt-1 text-muted">
              Nếu không thấy ứng dụng email mở ra, hãy gửi thư trực tiếp tới{" "}
              <span className="font-semibold text-ink select-all">{CONTACT_EMAIL}</span>{" "}
              (bấm Sao chép địa chỉ), kèm nội dung bạn đã sao chép.
            </p>
            <div className="mt-3">
              <Button type="button" variant="secondary" onClick={copyAddress}>
                {addressCopied === "ok" ? "Đã sao chép địa chỉ ✓" : "Sao chép địa chỉ"}
              </Button>
            </div>
            {addressCopied === "fail" ? (
              <p className="mt-2 text-muted">
                Không sao chép được tự động — hãy chạm giữ vào địa chỉ email ở trên để sao chép.
              </p>
            ) : null}
          </div>
        ) : null}
      </form>
    </Card>
  );
}
