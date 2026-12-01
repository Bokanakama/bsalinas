import { createContext, useContext, useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const ActionPending = createContext(false);

/** Keep the original label and dimensions while the initiating action is in flight. */
export function ActionButton({ children, onClick, disabled, className, variant = "ghost", ...props }: ButtonProps) {
  const pending = useContext(ActionPending);
  const [initiated, setInitiated] = useState(false);
  useEffect(() => { if (!pending) setInitiated(false); }, [pending]);
  const loading = pending && initiated;
  return <Button {...props} variant={variant} className={cn("relative h-auto whitespace-normal", className)}
    disabled={disabled || pending} aria-busy={loading}
    onClick={(event) => { setInitiated(true); onClick?.(event); }}
    onBlur={() => { if (!pending) setInitiated(false); }}>
    <span className={cn("inline-flex min-w-0 max-w-full items-center justify-center gap-2 [flex-direction:inherit]", loading && "opacity-0")}>{children}</span>
    {loading && <span className="absolute inset-0 flex items-center justify-center gap-2" role="status"><LoaderCircle className="animate-spin" /><span className="text-sm">Enviando…</span></span>}
  </Button>;
}