"use client";

import { useEffect, useRef } from "react";
import { BrandMark } from "./BrandMark";

/**
 * Opening "gate" shown once per browser session on the homepage.
 * Visibility is decided by an inline script before first paint (so repeat
 * visits never flash the gate); the animation itself is pure CSS in
 * globals.css. Add ?intro to the URL to replay it in the same tab.
 */
const DECIDE_SCRIPT = `try{var d=document.documentElement;if(d.dataset.gate){}else if(sessionStorage.getItem('pf-gate')&&!/[?&]intro(=|&|$)/.test(location.search)){d.dataset.gate='seen'}else{sessionStorage.setItem('pf-gate','1');d.dataset.gate='open';d.dataset.intro='1'}}catch(e){document.documentElement.dataset.gate='seen'}`;

function GateFace() {
  return (
    <div className="gate-face">
      <BrandMark variant="dark" />
      <p className="gate-line font-display">Opening the gate to safety</p>
      <span className="gate-gauge" aria-hidden="true" />
    </div>
  );
}

export function IntroGate() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.gate !== "open") return;
    // After every intro animation has finished, retire the gate so a later
    // client-side return to the homepage doesn't replay it.
    const timer = window.setTimeout(() => {
      root.dataset.gate = "seen";
      delete root.dataset.intro;
    }, 4300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DECIDE_SCRIPT }} />
      <div
        ref={ref}
        className="intro-gate"
        aria-hidden="true"
        onClick={() => {
          document.documentElement.dataset.gate = "seen";
        }}
      >
        <div className="gate-door gate-door-left">
          <div className="gate-door-inner">
            <GateFace />
          </div>
        </div>
        <div className="gate-door gate-door-right">
          <div className="gate-door-inner">
            <GateFace />
          </div>
        </div>
        <span className="gate-seam" />
      </div>
    </>
  );
}
