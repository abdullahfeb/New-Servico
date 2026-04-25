// src/components/common/StarRating.jsx
import React from "react";

export default function StarRating({ rating, size = "sm" }) {
  const sizeClass = size === "lg" ? "text-xl" : "text-sm";
  return (
    <span className={`${sizeClass} text-amber-400`}>
      {"★".repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? "½" : ""}
      <span className="text-gray-300">
        {"★".repeat(5 - Math.ceil(rating))}
      </span>
    </span>
  );
}
