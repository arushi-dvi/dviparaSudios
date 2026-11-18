import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "min-h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink placeholder:text-muted/80 transition-colors focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-accent aria-[invalid=true]:border-danger";

interface FieldShell {
  label: string;
  id: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
}

function Shell({
  label,
  id,
  hint,
  error,
  hideLabel,
  children,
}: FieldShell & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className={cn("text-sm font-bold", hideLabel && "sr-only")}
      >
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-muted text-sm">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-danger text-sm font-bold"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  id,
  hint,
  error,
  hideLabel,
  className,
  ...props
}: FieldShell & ComponentProps<"input">) {
  return (
    <Shell
      label={label}
      id={id}
      hint={hint}
      error={error}
      hideLabel={hideLabel}
    >
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={cn(control, className)}
        {...props}
      />
    </Shell>
  );
}

export function SelectField({
  label,
  id,
  hint,
  error,
  hideLabel,
  options,
  className,
  ...props
}: FieldShell &
  ComponentProps<"select"> & { options: { value: string; label: string }[] }) {
  return (
    <Shell
      label={label}
      id={id}
      hint={hint}
      error={error}
      hideLabel={hideLabel}
    >
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        className={cn(
          control,
          "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10",
          className,
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23889' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Shell>
  );
}

export function CheckboxField({
  label,
  id,
  ...props
}: { label: ReactNode; id: string } & ComponentProps<"input">) {
  return (
    <div className="flex items-start gap-3">
      <input
        type="checkbox"
        id={id}
        className="border-line mt-1 size-5 shrink-0 cursor-pointer rounded accent-[var(--primary)]"
        {...props}
      />
      <label htmlFor={id} className="text-muted cursor-pointer text-sm">
        {label}
      </label>
    </div>
  );
}
