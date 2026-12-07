"use client";

import Image from "next/image";
import { useState } from "react";

const circuits = [
  "Center",
  "Expand",
  "Balance",
  "Prepare",
  "Express",
  "Extend",
  "Unlock",
  "Flow",
  "Receive",
  "Relate",
  "Realize",
  "Act",
  "Transform",
  "Connect",
  "Manifest",
];

export default function SacredCircuitsCarousel() {
  const [index, setIndex] = useState(0);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sacred Circuits"
    >
      <figure aria-live="polite" aria-atomic="true">
        <Image
          src={`/${index + 1}.png`}
          width={300}
          height={300}
          alt=""
          className="mx-auto max-w-full h-auto"
        />
        <figcaption className="text-center mt-2">
          {circuits[index]} ({index + 1} of {circuits.length})
        </figcaption>
      </figure>
      <div className="flex justify-between gap-3 mt-4">
        <button
          type="button"
          className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() =>
            setIndex(
              (current) => (current - 1 + circuits.length) % circuits.length,
            )
          }
          aria-label="Previous circuit"
        >
          Previous
        </button>
        <button
          type="button"
          className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => setIndex((current) => (current + 1) % circuits.length)}
          aria-label="Next circuit"
        >
          Next
        </button>
      </div>
    </div>
  );
}
