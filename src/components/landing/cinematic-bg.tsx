"use client";

import { useEffect, useState } from "react";

const PHOTOS = [
  "/images/institute-1.jpeg",
  "/images/institute-2.jpeg",
  "/images/institute-3.jpeg",
  "/images/institute-4.jpeg",
  "/images/institute-5.jpeg",
];

export function CinematicBg() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % PHOTOS.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="cine" aria-hidden="true">
      {PHOTOS.map((src, i) => (
        <div
          key={src}
          className={"cine-slide" + (i === active ? " on" : "")}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="cine-overlay" />
    </div>
  );
}
