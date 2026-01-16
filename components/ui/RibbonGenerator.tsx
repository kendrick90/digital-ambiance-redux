'use client';

import { useEffect, useRef, useState } from 'react';

interface Config {
  lines: number;
  spread: number;
  amp: number;
  tilt: number;
  speed: number;
  freq: number;
  counter: number;
  fold: number;
  pulse: number;
  hueStart: number;
  hueEnd: number;
  saturation: number;
  stroke: number;
  trails: number;
  glow: boolean;
  parallax: number;
  lightMode: boolean;
}

const presets: Record<string, Config> = {
  default: { lines: 25, spread: 1.5, amp: 24, speed: 0.046, freq: 0.0083, counter: 2.0, fold: 0.0, pulse: 0.43, hueStart: 200, hueEnd: 240, saturation: 60, trails: 0, glow: false, tilt: 0, stroke: 1, parallax: 1.0, lightMode: false },
  cyber: { lines: 80, spread: 2.0, amp: 60, speed: 0.08, freq: 0.012, counter: 1.5, fold: 0.5, pulse: 0.8, hueStart: 280, hueEnd: 340, saturation: 70, trails: 0.2, glow: true, tilt: 0.5, stroke: 1.5, parallax: 1.0, lightMode: false },
  silk: { lines: 150, spread: 1.2, amp: 40, speed: 0.02, freq: 0.005, counter: 3.0, fold: 0.1, pulse: 0.2, hueStart: 200, hueEnd: 220, saturation: 50, trails: 0.1, glow: false, tilt: 0, stroke: 0.5, parallax: 1.0, lightMode: false },
  sunset: { lines: 12, spread: 0.9, amp: 13, speed: 0.096, freq: 0.0073, counter: 4, fold: 0.58, pulse: 0.5, hueStart: 262, hueEnd: 360, saturation: 100, trails: 0, glow: false, tilt: 0, stroke: 2, parallax: 0, lightMode: false },
  wire: { lines: 15, spread: 4.0, amp: 150, speed: 0.03, freq: 0.02, counter: 0.5, fold: 0.0, pulse: 0.0, hueStart: 0, hueEnd: 0, saturation: 0, trails: 0, glow: false, tilt: 1.0, stroke: 3, parallax: 1.0, lightMode: false },
  chaos: { lines: 100, spread: 0.5, amp: 80, speed: 0.12, freq: 0.025, counter: 2.5, fold: 2.0, pulse: 1.5, hueStart: 0, hueEnd: 360, saturation: 80, trails: 0.05, glow: true, tilt: 0, stroke: 0.8, parallax: 1.0, lightMode: false },
};

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function Slider({ label, value, min, max, step, onChange }: SliderProps) {
  return (
    <div className="mb-4">
      <label className="flex justify-between items-center text-[11px] font-semibold text-gray-400 mb-1.5">
        {label}
        <input
          type="number"
          value={value}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="w-[50px] bg-white/5 border border-white/10 text-white rounded px-1 py-0.5 text-[10px] font-mono text-right focus:outline-none focus:border-[#b638f6]"
        />
      </label>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1 cursor-pointer accent-[#b638f6]"
      />
    </div>
  );
}

export default function RibbonGenerator({ showControls = true }: { showControls?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [config, setConfig] = useState<Config>(presets.sunset);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('shape');
  const configRef = useRef<Config>(config);
  const timeRef = useRef(0);
  const tiltXRef = useRef(0);
  const tiltYRef = useRef(0);
  const mouseXRef = useRef(0);
  const mouseYRef = useRef(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const getPoint = (p: number, normIndex: number, t: number) => {
      const cfg = configRef.current;
      let attenuation = Math.sin(p * Math.PI);
      attenuation = Math.pow(attenuation, 2);

      let pulseMod = 1.0;
      if (cfg.pulse > 0) {
        pulseMod = 1.0 + Math.sin(p * 6.0 - t * 0.8) * cfg.pulse;
      }

      const spreadOffset = normIndex * cfg.spread * 2.0 * pulseMod;
      const freqScale = width * cfg.freq;

      const phaseA = p * freqScale - t;
      const phaseB = p * freqScale * 1.5 + t * 0.7;

      const yOsc = Math.sin(phaseA + spreadOffset) + Math.sin(phaseB + spreadOffset) * cfg.counter;
      const xOsc = Math.cos(phaseA + spreadOffset) + Math.cos(phaseB + spreadOffset) * cfg.counter;

      const perspectiveY = 1.0 - Math.abs(cfg.tilt) * 0.5;
      const mouseInfluenceX = tiltXRef.current * 100 * attenuation;
      const mouseInfluenceY = tiltYRef.current * 50 * attenuation;

      const xBase = p * width;
      const yBase = height / 2;

      const finalX = xBase - xOsc * cfg.amp * cfg.fold * attenuation + yOsc * cfg.amp * cfg.tilt + mouseInfluenceX;
      const finalY = yBase + yOsc * cfg.amp * attenuation * perspectiveY + mouseInfluenceY;

      return { x: finalX, y: finalY };
    };

    const draw = () => {
      const cfg = configRef.current;

      // Always use source-over for clearing/filling background
      ctx.globalCompositeOperation = 'source-over';

      if (cfg.trails > 0) {
        // Use a more aggressive fade to ensure pixels fully disappear
        // Add a small boost to prevent lingering pixels
        const fadeOpacity = Math.min(1, (1 - cfg.trails) + 0.03);
        const bgColor = cfg.lightMode
          ? `rgba(240, 242, 245, ${fadeOpacity})`
          : `rgba(5, 5, 5, ${fadeOpacity})`;
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
      } else {
        // Full clear with background color
        ctx.clearRect(0, 0, width, height);
        if (cfg.lightMode) {
          ctx.fillStyle = 'rgb(240, 242, 245)';
          ctx.fillRect(0, 0, width, height);
        }
      }

      timeRef.current += cfg.speed * 0.1;

      const targetTiltX = (mouseXRef.current / width - 0.5) * cfg.parallax;
      const targetTiltY = (mouseYRef.current / height - 0.5) * cfg.parallax;
      tiltXRef.current += (targetTiltX - tiltXRef.current) * 0.05;
      tiltYRef.current += (targetTiltY - tiltYRef.current) * 0.05;

      // Now set composite operation for drawing lines
      ctx.globalCompositeOperation = cfg.glow ? 'lighter' : 'source-over';
      ctx.lineWidth = cfg.stroke;

      let baseOpacity = 30.0 / cfg.lines;
      if (baseOpacity > 0.8) baseOpacity = 0.8;
      if (baseOpacity < 0.05) baseOpacity = 0.05;

      const segments = Math.min(Math.floor(width / 2), 600);

      for (let i = 0; i < cfg.lines; i++) {
        ctx.beginPath();

        const normIndex = i / Math.max(cfg.lines - 1, 1);
        const lineHue = cfg.hueStart + (cfg.hueEnd - cfg.hueStart) * normIndex;
        // Adjust lightness based on mode
        const l = cfg.lightMode ? '45%' : '60%';

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        const cTrans = `hsla(${lineHue}, ${cfg.saturation}%, ${l}, 0)`;
        const cSolid = `hsla(${lineHue}, ${cfg.saturation}%, ${l}, ${baseOpacity})`;
        const cHigh = `hsla(${lineHue + 20}, ${cfg.saturation}%, 80%, ${baseOpacity})`;

        grad.addColorStop(0, cTrans);
        grad.addColorStop(0.2, cSolid);
        grad.addColorStop(0.5, cHigh);
        grad.addColorStop(0.8, cSolid);
        grad.addColorStop(1, cTrans);

        ctx.strokeStyle = grad;

        const p0 = getPoint(0, normIndex, timeRef.current);
        ctx.moveTo(p0.x, p0.y);

        for (let j = 1; j <= segments; j++) {
          const p = j / segments;
          const pt = getPoint(p, normIndex, timeRef.current);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseXRef.current = e.clientX;
      mouseYRef.current = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const updateConfig = (key: keyof Config, value: number | boolean) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const loadPreset = (name: string) => {
    if (presets[name]) {
      setConfig(presets[name]);
    }
  };

  const randomize = () => {
    setConfig((prev) => ({
      ...prev,
      lines: Math.floor(Math.random() * 100) + 10,
      spread: Math.random() * 3 + 0.5,
      amp: Math.random() * 100 + 20,
      speed: Math.random() * 0.1,
      hueStart: Math.floor(Math.random() * 360),
      hueEnd: Math.floor(Math.random() * 360),
      fold: Math.random() * 2,
      tilt: Math.random() * 2 - 1,
    }));
  };

  const saveImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `ribbon_art_${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const tabs = ['shape', 'flow', 'color', 'render'];

  return (
    <div className="absolute inset-0 w-full h-full">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {showControls && (
        <div
          className={`absolute top-5 left-5 flex flex-col gap-2.5 z-50 transition-transform duration-300 ${
            collapsed ? '-translate-x-[340px]' : ''
          }`}
        >
          {/* Toggle Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute left-[330px] top-0 w-10 h-10 bg-black/80 backdrop-blur-lg border border-white/10 rounded-lg text-white cursor-pointer flex items-center justify-center font-bold shadow-lg hover:bg-[#b638f6] hover:border-[#b638f6] transition-colors"
          >
            {collapsed ? '>' : '<'}
          </button>

          {/* Main Panel */}
          <div className="w-[300px] max-h-[90vh] bg-black/85 backdrop-blur-lg border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-white/10">
              <div className="flex justify-between items-center mb-3">
                <h1 className="text-sm font-bold text-white tracking-wider uppercase">Ribbon Engine</h1>
                <span className="text-[10px] text-gray-500">v3.1</span>
              </div>
              {/* Presets */}
              <div className="grid grid-cols-3 gap-1.5">
                {['default', 'cyber', 'silk', 'sunset', 'wire', 'chaos'].map((name) => (
                  <button
                    key={name}
                    onClick={() => loadPreset(name)}
                    className="bg-white/5 border-none text-gray-400 text-[10px] py-1.5 px-2 rounded cursor-pointer transition-colors hover:bg-white/10 hover:text-white capitalize"
                  >
                    {name === 'wire' ? 'Wireframe' : name}
                  </button>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10 bg-black/20">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2.5 px-2 bg-transparent border-none text-[11px] font-semibold cursor-pointer border-b-2 transition-colors uppercase ${
                    activeTab === tab
                      ? 'text-[#b638f6] border-b-[#b638f6] bg-white/5'
                      : 'text-gray-500 border-b-transparent hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Scrollable Content */}
            <div className="p-4 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-gray-600">
              {/* Shape Tab */}
              {activeTab === 'shape' && (
                <div>
                  <Slider label="Line Count" value={config.lines} min={5} max={300} step={1} onChange={(v) => updateConfig('lines', v)} />
                  <Slider label="Ribbon Width" value={config.spread} min={0.1} max={5} step={0.1} onChange={(v) => updateConfig('spread', v)} />
                  <Slider label="Wave Height" value={config.amp} min={0} max={300} step={1} onChange={(v) => updateConfig('amp', v)} />
                  <Slider label="Stroke Width" value={config.stroke} min={0.1} max={10} step={0.1} onChange={(v) => updateConfig('stroke', v)} />
                </div>
              )}

              {/* Flow Tab */}
              {activeTab === 'flow' && (
                <div>
                  <Slider label="Master Speed" value={config.speed} min={0} max={0.2} step={0.001} onChange={(v) => updateConfig('speed', v)} />
                  <Slider label="Wave Frequency" value={config.freq} min={0.001} max={0.05} step={0.0001} onChange={(v) => updateConfig('freq', v)} />
                  <Slider label="Interference (Counter)" value={config.counter} min={0} max={4} step={0.1} onChange={(v) => updateConfig('counter', v)} />
                  <Slider label="Looping / Folding" value={config.fold} min={0} max={3} step={0.01} onChange={(v) => updateConfig('fold', v)} />
                  <Slider label="Pulse (Breathing)" value={config.pulse} min={0} max={2} step={0.01} onChange={(v) => updateConfig('pulse', v)} />
                </div>
              )}

              {/* Color Tab */}
              {activeTab === 'color' && (
                <div>
                  <div className="mb-4">
                    <label className="text-[11px] font-semibold text-gray-400 mb-2 block">Theme Mode</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateConfig('lightMode', false)}
                        className={`flex-1 py-2 px-3 rounded border text-[11px] font-semibold transition-colors ${
                          !config.lightMode
                            ? 'bg-[#b638f6] border-[#b638f6] text-white'
                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                        }`}
                      >
                        Dark
                      </button>
                      <button
                        onClick={() => updateConfig('lightMode', true)}
                        className={`flex-1 py-2 px-3 rounded border text-[11px] font-semibold transition-colors ${
                          config.lightMode
                            ? 'bg-[#b638f6] border-[#b638f6] text-white'
                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                        }`}
                      >
                        Light
                      </button>
                    </div>
                  </div>
                  <Slider label="Start Hue" value={config.hueStart} min={0} max={360} step={1} onChange={(v) => updateConfig('hueStart', v)} />
                  <div
                    className="h-1 rounded mb-4 -mt-2"
                    style={{ background: 'linear-gradient(to right, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))' }}
                  />
                  <Slider label="End Hue" value={config.hueEnd} min={0} max={360} step={1} onChange={(v) => updateConfig('hueEnd', v)} />
                  <div
                    className="h-1 rounded mb-4 -mt-2"
                    style={{ background: 'linear-gradient(to right, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))' }}
                  />
                  <Slider label="Saturation" value={config.saturation} min={0} max={100} step={1} onChange={(v) => updateConfig('saturation', v)} />
                </div>
              )}

              {/* Render Tab */}
              {activeTab === 'render' && (
                <div>
                  <Slider label="Trails (Motion Blur)" value={config.trails} min={0} max={0.95} step={0.05} onChange={(v) => updateConfig('trails', v)} />
                  <p className="text-[10px] text-gray-500 -mt-2 mb-4">Higher = longer trails</p>

                  <div className="mb-4">
                    <label className="text-[11px] font-semibold text-gray-400 mb-2 block">Blend Mode</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateConfig('glow', false)}
                        className={`flex-1 py-2 px-3 rounded border text-[11px] font-semibold transition-colors ${
                          !config.glow
                            ? 'bg-[#b638f6] border-[#b638f6] text-white'
                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                        }`}
                      >
                        Normal
                      </button>
                      <button
                        onClick={() => updateConfig('glow', true)}
                        className={`flex-1 py-2 px-3 rounded border text-[11px] font-semibold transition-colors ${
                          config.glow
                            ? 'bg-[#b638f6] border-[#b638f6] text-white'
                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                        }`}
                      >
                        Neon (Additive)
                      </button>
                    </div>
                  </div>

                  <Slider label="Mouse Parallax" value={config.parallax} min={0} max={4} step={0.1} onChange={(v) => updateConfig('parallax', v)} />
                  <Slider label="Tilt Effect" value={config.tilt} min={-2} max={2} step={0.1} onChange={(v) => updateConfig('tilt', v)} />
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-white/10 flex gap-3">
              <button
                onClick={randomize}
                className="flex-1 py-2 px-3 rounded-md border border-white/10 bg-white/5 text-white text-[11px] font-semibold cursor-pointer flex items-center justify-center gap-2 transition-colors hover:bg-white/10"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                </svg>
                Random
              </button>
              <button
                onClick={saveImage}
                className="flex-1 py-2 px-3 rounded-md border border-white/10 bg-white/5 text-white text-[11px] font-semibold cursor-pointer flex items-center justify-center gap-2 transition-colors hover:bg-white/10"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm6 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                </svg>
                Snap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
