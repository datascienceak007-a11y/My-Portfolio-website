'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';

function NeuralNetworkVisual() {
  const layers = [4, 6, 6, 4, 2];
  const width = 480;
  const height = 360;
  const layerSpacing = width / (layers.length + 1);

  const nodes = React.useMemo(() => {
    return layers.map((count, layerIdx) => {
      const x = layerSpacing * (layerIdx + 1);
      const spacing = height / (count + 1);
      return Array.from({ length: count }, (_, nodeIdx) => ({
        x,
        y: spacing * (nodeIdx + 1),
        layerIdx,
        nodeIdx,
      }));
    });
  }, []);

  const connections = React.useMemo(() => {
    const conns: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
    for (let l = 0; l < nodes.length - 1; l++) {
      nodes[l].forEach((n1) => {
        nodes[l + 1].forEach((n2) => {
          conns.push({
            x1: n1.x,
            y1: n1.y,
            x2: n2.x,
            y2: n2.y,
            key: `${l}-${n1.nodeIdx}-${n2.nodeIdx}`,
          });
        });
      });
    }
    return conns;
  }, [nodes]);

  return (
    <div className="relative flex items-center justify-center">
      {/* Glow background */}
      <div className="absolute inset-0 gradient-blob animate-pulse-glow" />

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="relative w-full max-w-[480px]"
        fill="none"
      >
        {/* Connections */}
        {connections.map((conn, i) => (
          <motion.line
            key={conn.key}
            x1={conn.x1}
            y1={conn.y1}
            x2={conn.x2}
            y2={conn.y2}
            stroke="url(#connection-gradient)"
            strokeWidth="0.4"
            opacity={0.25}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.25 }}
            transition={{
              duration: 1.2,
              delay: i * 0.002,
            }}
          />
        ))}

        {/* Nodes */}
        {nodes.flat().map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r="4"
            fill="url(#node-gradient)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: i * 0.03 }}
          >
            <animate
              attributeName="r"
              values="4;5.5;4"
              dur="4s"
              begin={`${i * 0.08}s`}
              repeatCount="indefinite"
            />
          </motion.circle>
        ))}

        {/* Data flow particles */}
        {connections
          .filter((_, i) => i % 9 === 0)
          .map((conn, i) => (
            <motion.circle
              key={`particle-${i}`}
              r="1.8"
              fill="hsl(var(--brand-cyan))"
              initial={{ cx: conn.x1, cy: conn.y1, opacity: 0 }}
              animate={{
                cx: [conn.x1, conn.x2],
                cy: [conn.y1, conn.y2],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 2.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
              }}
            />
          ))}

        {/* Layer labels */}
        {layers.map((_, layerIdx) => (
          <text
            key={`label-${layerIdx}`}
            x={layerSpacing * (layerIdx + 1)}
            y={height - 8}
            textAnchor="middle"
            className="fill-muted-foreground font-mono"
            style={{ fontSize: '8px' }}
          >
            {layerIdx === 0 ? 'input' : layerIdx === layers.length - 1 ? 'output' : `h${layerIdx}`}
          </text>
        ))}

        <defs>
          <linearGradient id="connection-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(var(--brand-blue))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="hsl(var(--brand-cyan))" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="node-gradient">
            <stop offset="0%" stopColor="hsl(var(--brand-blue))" />
            <stop offset="100%" stopColor="hsl(var(--brand-cyan))" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-12"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid bg-grid-fade" />
      <div className="absolute left-[15%] top-[20%] -z-10 h-[400px] w-[400px] rounded-full bg-brand-blue/8 blur-[100px]" />
      <div className="absolute right-[10%] bottom-[15%] -z-10 h-[350px] w-[350px] rounded-full bg-brand-cyan/6 blur-[100px]" />

      <div className="container-max grid grid-cols-1 items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* Left: text content */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/40 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-emerald" />
            </span>
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-[2rem] font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.5rem]"
          >
            Building Intelligent
            <br />
            Systems That Solve
            <br />
            <span className="text-gradient">Real Problems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg"
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              onClick={() => scrollTo('#projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-blue/15 transition-all hover:shadow-xl hover:shadow-brand-blue/25 sm:px-6 sm:py-3"
            >
              <span className="relative z-10">View My Work</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-brand-blue/40 hover:bg-secondary sm:px-6 sm:py-3"
            >
              Let&apos;s Connect
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="flex items-center gap-3 pt-1"
          >
            <span className="text-xs text-muted-foreground sm:text-sm">Find me on</span>
            <div className="h-px w-6 bg-border sm:w-8" />
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/40 text-muted-foreground transition-all hover:border-brand-blue/40 hover:text-brand-blue sm:h-10 sm:w-10"
                aria-label={link.label}
              >
                <link.icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: animated visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <NeuralNetworkVisual />

          {/* Floating labels */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute left-0 top-6 rounded-lg border border-border bg-card/70 px-3 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-sm"
          >
            <span className="text-brand-blue">input</span> → features
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 1.5 }}
            className="absolute bottom-6 right-0 rounded-lg border border-border bg-card/70 px-3 py-1.5 text-xs font-mono text-muted-foreground backdrop-blur-sm"
          >
            <span className="text-brand-cyan">output</span> → prediction
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-muted-foreground/25 p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-muted-foreground/40"
          />
        </div>
      </motion.div>
    </section>
  );
}
