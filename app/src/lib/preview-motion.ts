import type { PointerEvent } from "react";

// Keep the hit area fixed. Only the artwork inside the button follows the pointer.
export function aimPreview(event: PointerEvent<HTMLButtonElement>) {
  if (
    event.pointerType !== "mouse" ||
    !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
      .matches
  )
    return;
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  button.style.setProperty(
    "--aim-x",
    String((2 * (event.clientX - rect.left)) / rect.width - 1),
  );
  button.style.setProperty(
    "--aim-y",
    String((2 * (event.clientY - rect.top)) / rect.height - 1),
  );
}
