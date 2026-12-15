import type { ComponentProps, ReactNode } from "react";

/* ---------- Input ---------- */

type InputProps = ComponentProps<"input"> & {
  label: string;
};

export function Input({ label, id, name, className = "", ...props }: InputProps) {
  const inputId = id ?? name;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-zinc-700">
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        className={`h-12 w-full rounded-lg border border-zinc-300 px-3 text-base outline-none sm:h-11 sm:text-sm pointer-coarse:h-12 pointer-coarse:text-base focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 ${className}`}
        {...props}
      />
    </div>
  );
}

/* ---------- Button ---------- */

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "outline";
};

const buttonVariants = {
  primary: "bg-emerald-700 text-white hover:bg-emerald-800",
  outline: "border border-zinc-300 hover:bg-zinc-100",
};

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`h-12 rounded-lg px-5 text-base font-medium transition-colors active:scale-[0.98] disabled:opacity-60 sm:h-11 sm:text-sm pointer-coarse:h-12 pointer-coarse:text-base ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
}

/* ---------- Alert ---------- */

export function Alert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
      {children}
    </p>
  );
}
