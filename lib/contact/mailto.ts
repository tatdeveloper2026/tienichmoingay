/**
 * mailto: links with a long, percent-encoded Vietnamese body break in
 * some mail clients (Outlook/Windows caps the URL around 2,000 chars;
 * 1,500 Vietnamese characters encode to ~10,000). Keep the full body
 * only while the whole URL stays under MAILTO_MAX_LENGTH; otherwise use
 * a short placeholder body and let the caller copy the full text.
 */
export const MAILTO_MAX_LENGTH = 1800;

export const SHORT_BODY_COPIED = "Nội dung đã được sao chép, vui lòng dán vào đây.";
export const SHORT_BODY_MANUAL =
  "Vui lòng dán vào đây nội dung đã soạn trong ô Nội dung trên trang liên hệ.";

export function mailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Full-body link when it fits, otherwise null (caller uses a short body). */
export function fullMailtoOrNull(to: string, subject: string, body: string): string | null {
  const href = mailtoHref(to, subject, body);
  return href.length <= MAILTO_MAX_LENGTH ? href : null;
}
