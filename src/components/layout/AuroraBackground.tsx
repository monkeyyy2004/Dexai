import { useEffect, useRef } from 'react';

type Point = readonly [x: number, y: number];
type Curve = readonly [Point, Point, Point, Point];

interface SilkLayer {
  top: Curve;
  bottom: Curve;
  stops: readonly (readonly [position: number, color: string])[];
  blur: number;
}

// Opaque color samples from the lightning mark and wordmark in dexai-logo.webp.
const brandBlue = '47, 101, 253'; // #2F65FD
const brandIndigo = '83, 76, 217'; // #534CD9

const silkLayers: SilkLayer[] = [
  {
    top: [[-0.14, 0.66], [0.16, 0.84], [0.36, 0.38], [1.14, 0.42]],
    bottom: [[-0.14, 1.16], [0.24, 1.12], [0.68, 1.16], [1.14, 1.12]],
    stops: [
      [0, `rgba(${brandBlue}, 0.28)`],
      [0.35, 'rgba(59, 91, 219, 0.46)'],
      [0.70, `rgba(${brandIndigo}, 0.44)`],
      [1, 'rgba(165, 180, 252, 0.22)'],
    ],
    blur: 48,
  },
  {
    top: [[-0.10, 0.71], [0.19, 0.81], [0.36, 0.43], [1.10, 0.46]],
    bottom: [[-0.10, 0.96], [0.26, 0.95], [0.56, 0.79], [1.10, 0.85]],
    stops: [
      [0, `rgba(${brandBlue}, 0.32)`],
      [0.28, `rgba(${brandBlue}, 0.68)`],
      [0.54, 'rgba(59, 91, 219, 0.72)'],
      [0.78, `rgba(${brandIndigo}, 0.64)`],
      [0.92, `rgba(${brandIndigo}, 0.36)`],
      [1, 'rgba(199, 210, 254, 0.14)'],
    ],
    blur: 18,
  },
  {
    top: [[-0.06, 0.708], [0.19, 0.804], [0.36, 0.424], [1.06, 0.454]],
    bottom: [[-0.06, 0.722], [0.19, 0.826], [0.37, 0.454], [1.06, 0.474]],
    stops: [
      [0, 'rgba(255, 255, 255, 0)'],
      [0.24, 'rgba(255, 255, 255, 0.94)'],
      [0.52, 'rgba(219, 234, 254, 0.88)'],
      [0.82, 'rgba(224, 231, 255, 0.48)'],
      [1, 'rgba(255, 255, 255, 0)'],
    ],
    blur: 7,
  },
  {
    top: [[0.04, 0.768], [0.27, 0.838], [0.48, 0.522], [1.08, 0.545]],
    bottom: [[0.04, 0.780], [0.27, 0.854], [0.49, 0.542], [1.08, 0.559]],
    stops: [
      [0, 'rgba(255, 255, 255, 0)'],
      [0.36, 'rgba(255, 255, 255, 0.68)'],
      [0.68, 'rgba(199, 210, 254, 0.54)'],
      [1, 'rgba(255, 255, 255, 0)'],
    ],
    blur: 12,
  },
];

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      for (const { top: [t0, t1, t2, t3], bottom: [b0, b1, b2, b3], stops, blur } of silkLayers) {
        const gradient = context.createLinearGradient(0, height * 0.85, width, height * 0.25);
        for (const [position, color] of stops) gradient.addColorStop(position, color);

        context.beginPath();
        context.moveTo(t0[0] * width, t0[1] * height);
        context.bezierCurveTo(t1[0] * width, t1[1] * height, t2[0] * width, t2[1] * height, t3[0] * width, t3[1] * height);
        context.lineTo(b3[0] * width, b3[1] * height);
        context.bezierCurveTo(b2[0] * width, b2[1] * height, b1[0] * width, b1[1] * height, b0[0] * width, b0[1] * height);
        context.closePath();
        context.filter = `blur(${blur * scale}px)`;
        context.fillStyle = gradient;
        context.fill();
      }
    };

    let frame = 0;
    const queueDraw = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('resize', queueDraw);
    return () => {
      window.removeEventListener('resize', queueDraw);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="aurora-background pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full opacity-[0.45]" />
    </div>
  );
}
