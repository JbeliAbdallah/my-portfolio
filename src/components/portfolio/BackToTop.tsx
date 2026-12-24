"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const opening = document.getElementById("home");
    if (!opening) return;

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry.isIntersecting),
    );
    observer.observe(opening);

    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="#home"
      aria-label="Back to top"
      title="Back to top"
      className={`fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-paper bg-teal text-on-teal transition-[opacity,translate,visibility,background-color] duration-200 hover:bg-teal-hover ${visible ? "" : "invisible translate-y-3 opacity-0"}`}
    >
      <FaArrowUp aria-hidden className="h-5 w-5" />
    </a>
  );
}
