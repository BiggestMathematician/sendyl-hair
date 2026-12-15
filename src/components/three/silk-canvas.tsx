"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";
import { silkFragment, silkTones, silkVariants, silkVertex } from "@/components/three/silk-shader";

// Fond « soie » : poster précompilé immédiat, puis shader Three.js à l’interaction, en pause hors écran
export function SilkCanvas({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.a11yMotion === "reduce";
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || reduce || saveData) return;

    let cancelled = false;
    let dispose = () => {};
    const start = async () => {
      const THREE = await import("three");
      if (cancelled) return;
      THREE.ColorManagement.enabled = false;
      const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1) * 0.75);
      const tone = silkTones.hero;
      const v = silkVariants[0];
      const uniforms = {
        uRes: { value: new THREE.Vector2() },
        uTime: { value: v.seed * 10 },
        uSeed: { value: v.seed },
        uAngle: { value: v.angle },
        uStrands: { value: v.strands },
        uShadow: { value: new THREE.Color(tone.shadow) },
        uBase: { value: new THREE.Color(tone.base) },
        uLight: { value: new THREE.Color(tone.light) },
      };
      const material = new THREE.ShaderMaterial({ uniforms, vertexShader: silkVertex, fragmentShader: silkFragment });
      const geometry = new THREE.PlaneGeometry(2, 2);
      const scene = new THREE.Scene();
      scene.add(new THREE.Mesh(geometry, material));
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "absolute inset-0 size-full";
      el.appendChild(canvas);

      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight, false);
        uniforms.uRes.value.set(el.clientWidth, el.clientHeight);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let visible = true;
      let raf = 0;
      let last = performance.now();
      const tick = (t: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden || t - last < 33) return;
        uniforms.uTime.value += (t - last) / 1000;
        last = t;
        renderer.render(scene, camera);
      };
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
      setLive(true);

      dispose = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // Démarre à la première interaction : aucun calcul GPU pour qui ne fait que passer
    const events = ["pointermove", "pointerdown", "scroll", "keydown", "touchstart"] as const;
    const trigger = () => {
      events.forEach((e) => removeEventListener(e, trigger));
      start();
    };
    events.forEach((e) => addEventListener(e, trigger, { once: true, passive: true }));
    return () => {
      cancelled = true;
      events.forEach((e) => removeEventListener(e, trigger));
      dispose();
    };
  }, []);

  return (
    <div ref={host} className={cn("absolute inset-0 overflow-hidden bg-espresso", className, live && "[&>picture]:opacity-0")}>
      <picture className="transition-opacity duration-[1.5s]">
        <source media="(max-width: 768px)" srcSet={asset("/textures/hero-mobile.webp")} />
        <img src={asset("/textures/hero.webp")} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
    </div>
  );
}
