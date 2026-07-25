import { useEffect, useRef } from "react";

/* Background orbs that drift with the pointer + film grain + cursor glow. */
export default function Ambient() {
  const orbA = useRef(null);
  const orbB = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    document.body.classList.add("has-pointer");

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    function tick() {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      if (glow.current) {
        glow.current.style.left = `${x}px`;
        glow.current.style.top = `${y}px`;
      }
      if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    }

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.current?.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(tick);

      const px = (e.clientX / window.innerWidth - 0.5) * 24;
      const py = (e.clientY / window.innerHeight - 0.5) * 18;
      if (orbA.current) orbA.current.style.transform = `translate(${px}px, ${py}px)`;
      if (orbB.current) orbB.current.style.transform = `translate(${-px * 0.7}px, ${-py * 0.7}px)`;
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="ambient__orb ambient__orb--a" ref={orbA}></div>
        <div className="ambient__orb ambient__orb--b" ref={orbB}></div>
        <div className="ambient__grain"></div>
      </div>
      <div className="cursor-glow" aria-hidden="true" ref={glow}></div>
    </>
  );
}
