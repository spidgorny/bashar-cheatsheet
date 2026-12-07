"use client";

import Image from "next/image";
import { useRef, useState } from "react";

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageSrc = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/${index + 1}.png`;

  function showPrevious() {
    setIndex((current) => (current - 1 + circuits.length) % circuits.length);
  }

  function showNext() {
    setIndex((current) => (current + 1) % circuits.length);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Sacred Circuits"
    >
      <figure aria-live="polite" aria-atomic="true">
        <button
          type="button"
          className="mx-auto block max-w-full cursor-zoom-in rounded focus-visible:outline-2 focus-visible:outline-offset-2"
          aria-label={`Open ${circuits[index]} in full screen`}
          onClick={() => dialogRef.current?.showModal()}
        >
          <Image
            src={imageSrc}
            width={300}
            height={300}
            alt=""
            className="max-w-full h-auto"
          />
        </button>
        <figcaption className="text-center mt-2">
          {circuits[index]} ({index + 1} of {circuits.length})
        </figcaption>
      </figure>
      <div className="flex justify-between gap-3 mt-4">
        <button
          type="button"
          className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={showPrevious}
          aria-label="Previous circuit"
        >
          Previous
        </button>
        <button
          type="button"
          className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={showNext}
          aria-label="Next circuit"
        >
          Next
        </button>
      </div>
      <dialog
        ref={dialogRef}
        aria-label="Sacred Circuits full-screen carousel"
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-neutral-950 p-4 text-white backdrop:bg-black"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end">
            <button
              type="button"
              className="rounded px-4 py-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close full-screen carousel"
            >
              Close
            </button>
          </div>
          <figure
            className="flex min-h-0 flex-1 flex-col items-center"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="relative min-h-0 w-full flex-1">
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-2 text-center">
              {circuits[index]} ({index + 1} of {circuits.length})
            </figcaption>
          </figure>
          <div className="mt-4 flex justify-between gap-3">
            <button
              type="button"
              className="rounded border border-white px-4 py-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={showPrevious}
              aria-label="Previous circuit"
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded border border-white px-4 py-2 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={showNext}
              aria-label="Next circuit"
            >
              Next
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
