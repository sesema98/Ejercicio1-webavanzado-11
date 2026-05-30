import React from "react";
import styles from "./Input.module.css";

export interface InputProps {
  label?: string;
  type?: "text" | "email" | "password" | "number";
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  type = "text",
  placeholder = " ",
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  helperText,
  icon,
}: InputProps) {
  return (
    <div className="mb-4">
      <div className={styles.inputWrapper}>
        {icon && (
          <div className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400">{icon}</div>
        )}

        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          className={[
            styles.input,
            error ? styles.error : "",
            icon ? "pl-10" : "pl-4",
            "w-full rounded-lg border-2 border-gray-300 py-3 pr-4 outline-none disabled:cursor-not-allowed disabled:bg-gray-100",
          ].join(" ")}
        />

        {label && (
          <label className={styles.floatingLabel}>
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}
      </div>

      {error ? (
        <p className={styles.errorMessage}>{error}</p>
      ) : helperText ? (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      ) : null}
    </div>
  );
}
