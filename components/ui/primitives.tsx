import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

/**
 * Small shadcn/ui-style primitives, hand-built to avoid extra
 * dependencies. Keep them dumb: styling + native semantics only.
 */

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark border border-primary shadow-[0_8px_18px_-10px_rgba(180,35,44,0.8)]",
  secondary:
    "bg-surface text-ink hover:border-gold border border-line",
  ghost: "bg-transparent text-ink hover:bg-ivory border border-transparent",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function buttonLinkClass(variant: ButtonVariant = "primary"): string {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
    buttonVariants[variant],
  );
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.35rem] border border-line bg-paper shadow-[0_2px_6px_rgba(43,26,18,0.05),0_16px_32px_-24px_rgba(43,26,18,0.35)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "gold",
}: {
  children: ReactNode;
  tone?: "gold" | "red" | "neutral";
}) {
  const tones = {
    // #6f551f: ≥ 4.5:1 on the tinted badge background (was #8a6d2f, 4.3:1).
    gold: "bg-gold/15 text-[#6f551f] border-gold/40",
    red: "bg-primary/10 text-primary border-primary/30",
    neutral: "bg-ivory text-muted border-line",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

const fieldClass =
  "min-h-11 w-full rounded-xl border border-line bg-surface px-3 py-2 text-base text-ink placeholder:text-muted sm:text-sm";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(fieldClass, props.className)} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn(fieldClass, props.className)} />;
}

export function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
      {children}
    </label>
  );
}

export function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-sm text-primary">
      {message}
    </p>
  );
}

/** Shared loading / empty / error state blocks for tool pages. */
export function StateBlock({
  kind,
  title,
  description,
}: {
  kind: "loading" | "empty" | "error" | "success";
  title: string;
  description?: string;
}) {
  const tones = {
    loading: "border-line bg-surface text-muted",
    empty: "border-line bg-ivory text-muted",
    error: "border-primary/40 bg-primary/5 text-primary",
    success: "border-gold/50 bg-gold/10 text-ink",
  } as const;
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={cn("rounded-2xl border px-5 py-6 text-center", tones[kind])}
    >
      <p className="font-semibold">{title}</p>
      {description ? <p className="mt-1 text-sm">{description}</p> : null}
    </div>
  );
}
