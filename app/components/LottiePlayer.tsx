"use client"
import React, { useEffect, useRef } from "react";
import lottie from "lottie-web";

type Props = {
  src?: string;
  width?: number | string;
  height?: number | string;
  loop?: boolean;
  autoplay?: boolean;
};

export default function LottiePlayer({
  src = "/Waving human hand. Hello gesture.json",
  width = 320,
  height = 320,
  loop = true,
  autoplay = true,
}: Props) {
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!container.current) return;

    const anim = lottie.loadAnimation({
      container: container.current,
      renderer: "svg",
      loop,
      autoplay,
      path: src,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
    });

    return () => anim.destroy();
  }, [src, loop, autoplay]);

  return (
    <div
      ref={container}
      style={{ width: typeof width === "number" ? `${width}px` : width, height: typeof height === "number" ? `${height}px` : height }}
      aria-hidden="true"
    />
  );
}
