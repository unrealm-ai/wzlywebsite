"use client";

import { useEffect, useRef } from "react";

/**
 * 「未知领域」生成式点阵地形。
 * 透视投影的点阵随时间起伏，右侧振幅更大；若干电光蓝节点从地形中升起，
 * 并由一条沿等高线流动的路径相连，寓意「从能力到交付」。
 * - 鼠标靠近时地形隆起
 * - 离开视口 / 页面隐藏时暂停
 * - prefers-reduced-motion 下只绘制静态一帧
 */

const Z_NEAR = 1;
const Z_FAR = 10;
const CAM_H = 1;
const ROWS = 46;

// 蓝色节点：u ∈ [0,1] 为横向位置，r ∈ [0,1] 为纵深（0 近 1 远）
const NODES: Array<[number, number, number]> = [
  [0.14, 0.42, 0.55],
  [0.31, 0.2, 0.9],
  [0.52, 0.55, 0.7],
  [0.63, 0.28, 1.15],
  [0.74, 0.12, 1.35],
  [0.86, 0.38, 1],
  [0.93, 0.62, 0.8],
];

// 流动路径所在的纵深行
const PATH_ROW = 0.22;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function FieldCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let cols = 80;
    let raf = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    let start = performance.now();
    let pausedAt = 0;

    const pointer = { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, strength: 0, target: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(46, Math.min(120, Math.round(width / 13)));
    };

    const surface = (x: number, z: number, u: number, t: number) => {
      const k = smoothstep(-0.4, 1.1, u);
      const amp = 0.08 + 0.62 * k;
      return (
        amp *
        (0.55 * Math.sin(x * 0.8 + z * 0.5 - t * 0.45) +
          0.32 * Math.sin(x * 2.2 - z * 1.25 + t * 0.7) +
          0.22 * Math.cos(z * 1.6 + x * 0.3 + t * 0.32))
      );
    };

    const draw = (time: number) => {
      const t = (time - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const horizon = height * 0.3;
      const f = ((height - horizon) * Z_NEAR) / CAM_H * 1.08;

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.strength += (pointer.target - pointer.strength) * 0.05;

      const project = (u: number, r: number) => {
        const z = Z_NEAR + (Z_FAR - Z_NEAR) * Math.pow(r, 1.45);
        const x = (u * (width / 2) * z) / f;
        const sx = width / 2 + u * (width / 2);
        let y = surface(x, z, u, t);
        const baseY = horizon + (CAM_H / z) * f;
        if (pointer.strength > 0.01) {
          const dx = (sx - pointer.x) / 150;
          const dy = (baseY - pointer.y) / 110;
          y += 0.5 * pointer.strength * Math.exp(-(dx * dx + dy * dy));
        }
        const sy = horizon + ((CAM_H - y) / z) * f;
        return { sx, sy, z, y };
      };

      // 1. 等高线（行）
      ctx.lineWidth = 1;
      for (let j = 0; j < ROWS; j += 2) {
        const r = j / (ROWS - 1);
        const fade = Math.pow(1 - r, 1.2);
        ctx.strokeStyle = `rgba(255,255,255,${0.035 + fade * 0.07})`;
        ctx.beginPath();
        for (let i = 0; i < cols; i++) {
          const u = -1.1 + (2.2 * i) / (cols - 1);
          const p = project(u, r);
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.stroke();
      }

      // 2. 点阵
      ctx.fillStyle = "#ffffff";
      for (let j = 0; j < ROWS; j++) {
        const r = j / (ROWS - 1);
        const fade = Math.pow(1 - r, 0.9);
        for (let i = 0; i < cols; i++) {
          const u = -1.1 + (2.2 * i) / (cols - 1);
          const p = project(u, r);
          const lift = Math.min(1, Math.max(0, p.y * 1.6 + 0.45));
          ctx.globalAlpha = Math.min(1, 0.08 + fade * (0.3 + 0.6 * lift));
          const s = Math.max(0.7, Math.min(2.6, 2.4 / p.z + 0.4));
          ctx.fillRect(p.sx - s / 2, p.sy - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;

      // 3. 流动路径（沿某一纵深行）
      ctx.save();
      ctx.strokeStyle = "rgba(92, 92, 255, 0.95)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "rgba(40, 40, 255, 0.9)";
      ctx.shadowBlur = 10;
      ctx.setLineDash([6, 10]);
      ctx.lineDashOffset = -t * 40;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = -0.3 + (1.3 * i) / 120;
        const p = project(u, PATH_ROW);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
      ctx.restore();

      // 4. 升起的节点
      NODES.forEach(([nu, nr, nh], idx) => {
        const u = nu * 2 - 1;
        const p = project(u, nr);
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + idx * 1.7);
        const stem = (nh * 120 + pulse * 18) / Math.sqrt(p.z);
        const topY = p.sy - stem;

        const grad = ctx.createLinearGradient(0, p.sy, 0, topY);
        grad.addColorStop(0, "rgba(80, 80, 255, 0.9)");
        grad.addColorStop(1, "rgba(80, 80, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.sx + 0.5, p.sy);
        ctx.lineTo(p.sx + 0.5, topY);
        ctx.stroke();

        ctx.save();
        ctx.shadowColor = "rgba(30, 30, 255, 1)";
        ctx.shadowBlur = 16 + pulse * 10;
        ctx.fillStyle = "#3b3bff";
        const s = 5 + pulse * 2;
        ctx.fillRect(p.sx - s / 2, p.sy - s / 2, s, s);
        ctx.restore();

        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillRect(p.sx - 1.5, topY - 1.5, 3, 3);
      });
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const play = () => {
      if (reduceMotion || raf || !inView || !pageVisible) return;
      if (pausedAt) {
        start += performance.now() - pausedAt;
        pausedAt = 0;
      }
      raf = requestAnimationFrame(loop);
    };

    const pause = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
      pausedAt = performance.now();
    };

    const onResize = () => {
      resize();
      if (reduceMotion || !raf) draw(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      pointer.tx = x;
      pointer.ty = y;
      pointer.target = inside ? 1 : 0;
      if (pointer.x < -1e3) {
        pointer.x = x;
        pointer.y = y;
      }
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) play();
      else pause();
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play();
      else pause();
    });

    resize();
    draw(performance.now());
    io.observe(canvas);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    play();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
