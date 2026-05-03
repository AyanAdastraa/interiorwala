"use client";

import React from 'react';
import { LazyMotion, domAnimation, m } from 'framer-motion';

// Use `m` instead of `motion` with LazyMotion — tree-shakes ~60% of framer-motion bundle

export const FadeUp = ({ children, delay = 0, className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const FadeIn = ({ children, delay = 0, y = 20, className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const SlideIn = ({ children, delay = 0, direction = "left", className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ opacity: 0, x: direction === "left" ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const ImageReveal = ({ children, delay = 0, className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const ScaleIn = ({ children, delay = 0, className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const StaggerContainer = ({ children, className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } }
      }}
      className={className}
    >
      {children}
    </m.div>
  </LazyMotion>
);

export const StaggerItem = ({ children, className = "" }) => (
  <m.div
    variants={{
      hidden: { opacity: 0, y: 25 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
      }
    }}
    className={className}
  >
    {children}
  </m.div>
);

export const LineReveal = ({ className = "" }) => (
  <LazyMotion features={domAnimation} strict>
    <m.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className={`h-px bg-warm-light origin-left ${className}`}
    />
  </LazyMotion>
);
