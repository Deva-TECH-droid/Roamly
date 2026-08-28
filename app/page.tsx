"use client";
import { useEffect } from "react";

import initPlanet3D from "@/components/3D/planet";

export default function Home() {
  useEffect(() => {
    const { scene, renderer } = initPlanet3D();

    return () => {
      if (renderer) {
        const gl = renderer.getContext();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="page">
      <section className="hero_main">
        <div className="content">
          <h1>Explore the World with Roamly</h1>

          <p>
            Discover breathtaking destinations and book everything you need for
            your perfect journey. From flights and hotels to unforgettable
            experiences, Roamly makes travel planning simple, seamless, and
            completely online.
          </p>

          <a
            href="https://roamly-steel.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="cta_btn">Get Started</button>
          </a>
        </div>

        <canvas className="planet-3D" />
      </section>
    </div>
  );
}
