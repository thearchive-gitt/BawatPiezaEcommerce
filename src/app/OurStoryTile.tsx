"use client";

import { useEffect, useRef, useState } from "react";
import InsideTileModel, { MODEL_TOP } from "./InsideTileModel";
import "./iso-tile.css";

/** The fully exploded tile, static: no scroll, no animation. It fits itself into whatever box it is placed in. */
const FIT_W = 600;
const FIT_H = 600;

export default function OurStoryTile() {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.6);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth) setS(Math.min(el.clientWidth / FIT_W, el.clientHeight / FIT_H));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // build the 3D scene only while the section is near the viewport; tear it down again when it is far away
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // keeps the tall exploded stack vertically centred (same maths as IsoTile)
  const ty = 0.47 * MODEL_TOP * s;

  return (
    <div className="iso-scene" ref={box} role="img" aria-label="Exploded view of the Bawat Pieza tile: sintra board, EVA rubber, piezo discs, dynamo and gear mechanism, aluminium frame with springs, and base plate">
      {near && (
        <div className="iso-cam" style={{ transform: `translateY(${ty}px) scale3d(${s}, ${s}, ${s})` }}>
          <div className="iso-world">
            <InsideTileModel />
          </div>
        </div>
      )}
    </div>
  );
}