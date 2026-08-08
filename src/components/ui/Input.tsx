"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type Props = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  defaultValue?: string | null;
  required?: boolean;
};

export default function Input({
  id,
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  required = false,
}: Props) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function validate(value: string) {
    if (required && !value.trim()) {
      setError(`${label} is required.`);
      return;
    }

    if (
      type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      setError("Please enter a valid email.");
      return;
    }

    setError("");
  }

  return (
    <>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          placeholder={placeholder}
          required={required}
          onChange={(e) => setValue(e.target.value)}
          onBlur={(e) => validate(e.target.value)}
          className="w-full rounded-xl border border-[#4A5C6A] bg-[#06141B] px-4 py-3 pr-12 text-[#CCD0CF] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/30"
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA8AB] transition hover:text-[#CCD0CF]"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </>
  );
}
