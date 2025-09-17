import React from "react";

export function Badge({ variant = "solid", className = "", ...props }) {
  const styles = {
    solid:
      "inline-flex items-center gap-1 rounded-full bg-amber-600 px-3 py-1 text-xs font-semibold text-white",
    outline:
      "inline-flex items-center gap-1 rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-800",
  };
  return <span className={`${styles[variant]} ${className}`} {...props} />;
}
