"use client";

import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md";
}

export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-bold cursor-pointer transition-[filter,transform,box-shadow] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap";
  const sizes = size === "sm" ? "h-9 px-4 text-[13.5px]" : "h-[42px] px-5 text-sm";
  const variants: Record<string, string> = {
    primary: "border-none bg-trulu-blue text-white shadow-[var(--shadow-sm)] hover:brightness-[1.06]",
    outline: "border border-(--border-strong) bg-(--surface) text-(--ink-soft) hover:border-trulu-blue hover:text-trulu-blue",
    ghost: "border-none bg-transparent text-(--ink-soft) hover:bg-(--grey-100)",
    danger: "border border-coral bg-(--surface) text-[#D5493C] hover:bg-[#FFE7E4]",
  };
  return <button className={`${base} ${sizes} ${variants[variant]} ${className}`} {...props} />;
}
