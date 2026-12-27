import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { useRef, type ReactNode, type ComponentPropsWithRef } from "react";
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;
export const DialogClose = DialogPrimitive.Close;
export function DialogContent({
  className,
  children,
  toolbar,
  ...props
}: ComponentPropsWithRef<typeof DialogPrimitive.Content> & {
  toolbar?: ReactNode;
}) {
  const opener = useRef<HTMLElement | null>(null);
  const close = (
    <DialogPrimitive.Close className="dialog-close" aria-label="Close dialog">
      <X size={20} />
    </DialogPrimitive.Close>
  );
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="dialog-overlay" />
      <DialogPrimitive.Content
        className={cn("dialog-content", toolbar && "with-toolbar", className)}
        onOpenAutoFocus={() => {
          // Controlled dialogs can have several openers and no Radix trigger.
          const from = document.activeElement;
          if (from instanceof HTMLElement && from !== document.body) {
            opener.current = from.closest(".mobile-nav-dialog")
              ? document.getElementById("menu-toggle")
              : from;
          }
        }}
        onCloseAutoFocus={(event) => {
          if (opener.current?.isConnected) {
            event.preventDefault();
            opener.current.focus({ preventScroll: true });
          }
        }}
        {...props}
      >
        {toolbar && (
          <div className="dialog-toolbar">
            {toolbar}
            {close}
          </div>
        )}
        {children}
        {!toolbar && close}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
