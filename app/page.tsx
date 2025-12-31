"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";

export default function Landing() {
  const router = useRouter();
  const gatewayRef = useRef<HTMLDivElement>(null);

  function enterRealm() {
    gatewayRef.current?.classList.add("realm-exit");
    setTimeout(() => {
      router.push("/chat");
    }, 550);
  }

  return (
    <div ref={gatewayRef} className="landing gateway">
      <h1 className="landing-title">MIMIR</h1>
      <p className="landing-subtitle">
        Wisdom of the Nine Realms, bound to reason and truth
      </p>

      <button className="enter-button" onClick={enterRealm}>
        Enter the Nine Realms
      </button>
    </div>
  );
}
