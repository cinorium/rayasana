"use client";

import React, { useId } from "react";
import { HelpCircle } from "lucide-react";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  tooltip?: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function FieldWrapper({
  label,
  htmlFor,
  tooltip,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium flex items-center gap-1.5"
          style={{ color: "var(--ray-text)" }}
        >
          <span>{label}</span>
          {tooltip && (
            <span className="group relative inline-flex items-center" title={tooltip}>
              <HelpCircle
                className="w-3.5 h-3.5 opacity-60 hover:opacity-100 cursor-help"
                aria-label={tooltip}
              />
            </span>
          )}
        </label>
        {hint && (
          <span className="text-xs" style={{ color: "var(--ray-text-muted)" }}>
            {hint}
          </span>
        )}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  tooltip?: string;
  hint?: string;
  error?: string;
  showSlider?: boolean;
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 10000000,
  step = 1,
  prefix,
  suffix,
  tooltip,
  hint,
  error,
  showSlider = false,
}: NumberInputProps) {
  const id = useId();

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (Number.isNaN(parsed)) {
      onChange(0);
    } else {
      onChange(parsed);
    }
  };

  return (
    <FieldWrapper label={label} htmlFor={id} tooltip={tooltip} hint={hint} error={error}>
      <div
        className="flex items-center border px-3 py-2 transition-colors focus-within:ring-2"
        style={{
          backgroundColor: "var(--ray-surface-card)",
          borderColor: error ? "#B91C1C" : "var(--ray-border)",
          borderRadius: "var(--ray-radius-btn)",
        }}
      >
        {prefix && (
          <span className="mr-2 text-sm font-medium select-none" style={{ color: "var(--ray-text-muted)" }}>
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={handleTextChange}
          className="w-full bg-transparent text-sm font-medium focus:outline-none tabular-nums"
          style={{ color: "var(--ray-text)" }}
        />
        {suffix && (
          <span className="ml-2 text-xs font-medium select-none" style={{ color: "var(--ray-text-muted)" }}>
            {suffix}
          </span>
        )}
      </div>
      {showSlider && (
        <input
          type="range"
          aria-label={`${label} slider`}
          min={min}
          max={max}
          step={step}
          value={Math.min(max, Math.max(min, value))}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-1.5 mt-1 cursor-pointer accent-[var(--ray-accent)]"
        />
      )}
    </FieldWrapper>
  );
}

interface SelectOption {
  label: string;
  value: string;
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  tooltip,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: SelectOption[];
  tooltip?: string;
}) {
  const id = useId();
  return (
    <FieldWrapper label={label} htmlFor={id} tooltip={tooltip}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2"
        style={{
          backgroundColor: "var(--ray-surface-card)",
          borderColor: "var(--ray-border)",
          borderRadius: "var(--ray-radius-btn)",
          color: "var(--ray-text)",
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-semibold uppercase tracking-wider" style={{ color: "var(--ray-text-muted)" }}>
        {title}
      </legend>
      {description && (
        <p className="text-xs" style={{ color: "var(--ray-text-muted)" }}>
          {description}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </fieldset>
  );
}
