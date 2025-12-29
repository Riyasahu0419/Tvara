"use client";

import { motion, Transition } from "motion/react";
import { useEffect, useRef, useState } from "react";

type BlurTextProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  threshold?: number;
  rootMargin?: string;
  easing?: (t: number) => number;
  onAnimationComplete?: () => void;
  stepDuration?: number;
};

const BlurText: React.FC<BlurTextProps> = ({
  text = "",
  delay = 200,
  className = "",
  animateBy = "words",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  easing = (t: number) => t,
  onAnimationComplete,
  stepDuration = 0.35
}) => {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(ref.current as Element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  /* ---------------- VARIANTS ---------------- */

  // Parent hover state
  const containerVariants = {
    blurred: {},
    sharp: {}
  };

  // Child blur behavior
  const letterVariants = {
    blurred: {
      filter: "blur(6px)"
    },
    sharp: {
      filter: "blur(0px)"
    }
  };

  const entranceFrom = {
    filter: "blur(10px)",
    opacity: 0,
    y: direction === "top" ? -40 : 40
  };

  const entranceTo = {
    filter: "blur(6px)", // ends blurred
    opacity: 1,
    y: 0
  };

  return (
    <motion.p
      ref={ref}
      className={className}
      style={{
        display: "flex",
        flexWrap: "wrap",
        cursor: "pointer"
      }}
      variants={containerVariants}
      initial="blurred"
      whileHover="sharp" // 👈 ONE hover clears ALL
    >
      {elements.map((segment, index) => {
        const spanTransition: Transition = {
          duration: stepDuration,
          delay: (index * delay) / 1000,
          ease: easing
        };

        return (
          <motion.span
            key={index}
            variants={letterVariants}
            initial={entranceFrom}
            animate={inView ? entranceTo : entranceFrom}
            transition={spanTransition}
            onAnimationComplete={
              index === elements.length - 1
                ? onAnimationComplete
                : undefined
            }
            style={{
              display: "inline-block",
              
              willChange: "filter, transform, opacity"
            }}
          >
            {segment === " " ? "\u00A0" : segment}
            {animateBy === "words" &&
              index < elements.length - 1 &&
              "\u00A0"}
          </motion.span>
        );
      })}
    </motion.p>
  );
};

export default BlurText;
