import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import styles from "./ParticlesBackground.module.css";

const init = async (engine) => {
  await loadSlim(engine);
};

export const ParticlesBackground = () => {
  return (
    <ParticlesProvider init={init}>
      <Particles
        id="tsparticles"
        className={styles.particlesBackground}
        options={{
          fullScreen: {
            enable: false,
          },
          particles: {
            number: {
              value: 70,
              density: { enable: true, area: 900 },
            },
            color: { value: "#2563eb" },
            shape: { type: "circle" },
            opacity: { value: 0.6 },
            size: { value: { min: 2, max: 4 } },
            links: {
              enable: true,
              distance: 150,
              color: "#3b82f6",
              opacity: 0.35,
              width: 1.2,
            },
            move: { enable: true, speed: 0.8 },
          },
          interactivity: {
            events: {
              onHover: {
                enable: true,
                mode: "grab",
              },
            },
            modes: {
              grab: {
                distance: 140,
                links: {
                  opacity: 0.4,
                },
              },
            },
          },
          detectRetina: true,
        }}
      />
    </ParticlesProvider>
  );
};
