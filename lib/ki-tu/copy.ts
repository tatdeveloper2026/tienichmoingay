/**
 * Copy vào clipboard, chạy được cả trong in-app browser (Zalo/Facebook/TikTok)
 * hay chặn navigator.clipboard. Trả false nếu thất bại — UI KHÔNG được báo
 * "đã copy" khi false. Chỉ gọi ở client.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // rơi xuống cách dự phòng
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.opacity = "0";
    // ≥ 16px để iOS không tự zoom khi focus vào textarea tạm.
    ta.style.fontSize = "16px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length); // iOS
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
