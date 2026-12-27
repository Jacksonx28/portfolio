import { useEffect, useRef } from "react";

// The Clipboard API can be missing on HTTP or denied in an embedded browser.
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const current = document.activeElement;
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.tabIndex = -1;
    field.style.cssText =
      "position:fixed;left:0;top:0;opacity:0;font-size:16px";
    // Keep the temporary field inside the active focus trap.
    (current?.closest('[role="dialog"]') ?? document.body).appendChild(field);
    try {
      field.focus({ preventScroll: true });
      field.select();
      field.setSelectionRange(0, text.length);
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      if (current instanceof HTMLElement)
        current.focus({ preventScroll: true });
    }
  }
}

export function CopyField({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.select();
  }, [value]);
  return (
    <label className="manual-copy">
      {label} · Select and copy
      <input
        ref={ref}
        readOnly
        value={value}
        onClick={(e) => e.currentTarget.select()}
      />
    </label>
  );
}
