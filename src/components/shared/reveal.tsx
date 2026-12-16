"use client";

import { animate, inView } from "motion";
import { useEffect, useRef } from "react";

import { EASE, prefersReducedMotion, REVEAL_DISTANCE, REVEAL_DURATION } from "@/lib/motion";

interface RevealProps extends React.ComponentProps<"div"> {
  delay?: number;
}

// O conteúdo sai do servidor visível. Só é escondido no navegador, e apenas se
// ainda estiver abaixo da tela: sem JavaScript ou com movimento reduzido, nada muda.
export function Reveal({ delay = 0, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    function clearStyles() {
      element?.style.removeProperty("opacity");
      element?.style.removeProperty("transform");
    }

    element.style.opacity = "0";
    element.style.transform = `translateY(${REVEAL_DISTANCE}px)`;

    let controls: ReturnType<typeof animate> | undefined;
    const stopObserving = inView(element, () => {
      controls = animate(
        element,
        { opacity: [0, 1], transform: [`translateY(${REVEAL_DISTANCE}px)`, "translateY(0px)"] },
        { duration: REVEAL_DURATION, delay, ease: EASE },
      );
      controls.then(clearStyles);
    });

    return () => {
      stopObserving();
      controls?.stop();
      clearStyles();
    };
  }, [delay]);

  return <div ref={ref} {...props} />;
}
