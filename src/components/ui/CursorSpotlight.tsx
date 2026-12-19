
"use client";

import { useEffect, useState } from "react";

export default function CursorSpotlight() {
  const [position, setPosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      style={{
        background: `radial-gradient(
          280px circle at ${position.x}px ${position.y}px,
          rgba(237, 227, 200, 0.14),
          rgba(185, 120, 133, 0.06) 40%,
          transparent 75%
        )`,
        transition: "background 0.08s ease-out",
      }}
    />
  );
}
