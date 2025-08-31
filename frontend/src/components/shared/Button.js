// components/Button.jsx
import React from "react";
import clsx from "clsx";

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary", // 'primary' = Prosseguir, 'secondary' = Cancelar
  type = "button",
}) {
  const baseClasses =
    "rounded-3xl font-bold py-2 px-6 transition-colors duration-200 flex-none w-full sm:w-auto max-w-xs";

  const variantClasses = clsx({
    "bg-white text-brandBlue hover:bg-white/20": variant === "primary",
    "bg-gray-400 text-white hover:bg-gray-500": variant === "secondary",
  });

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed hover:bg-none"
    : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${disabledClasses}`}
    >
      {children}
    </button>
  );
}
