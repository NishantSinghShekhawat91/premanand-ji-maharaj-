import React, { useEffect, useState } from 'react';
import { SEEKER_SCENARIOS, SEVA_SPOTS } from '../data/satsangData';
import { RADHA_MANDIR_WORLD } from '../three/builders';
import { LanguageCode } from '../types/game';

interface CircularMinimapProps {
  minimapRef: React.MutableRefObject<{ playerX: number; playerZ: number; camYaw: number }>;
  guidedSeekerIds: string[];
  language: LanguageCode;
}

interface RadarDot {
  id: string;
  sx: number;
  sy: number;
  color: string;
  size: number;
  label?: string;
}

const LANDMARK_LABELS: Record<LanguageCode, { keliKunj: string; radhaMandir: string; yamuna: string }> = {
  en: { keliKunj: 'Keli Kunj', radhaMandir: 'Radha Mandir', yamuna: 'Yamuna' },
  hi: { keliKunj: 'केलि कुंज', radhaMandir: 'राधा मंदिर', yamuna: 'यमुना' },
  ne: { keliKunj: 'केलि कुञ्ज', radhaMandir: 'राधा मन्दिर', yamuna: 'यमुना' },
  ja: { keliKunj: 'ケリクンジ', radhaMandir: 'ラニ寺院', yamuna: 'ヤムナー' },
  fr: { keliKunj: 'Keli Kunj', radhaMandir: 'Temple Radha', yamuna: 'Yamuna' },
};

const RADAR_SIZE = 114;
const RADAR_CENTER = RADAR_SIZE / 2;
const RADAR_RANGE = 32; // world units visible inside radar radius
const RADAR_PIXEL_RADIUS = RADAR_SIZE / 2 - 9;

export const CircularMinimap: React.FC<CircularMinimapProps> = ({
  minimapRef,
  guidedSeekerIds,
  language,
}) => {
  const labels = LANDMARK_LABELS[language] || LANDMARK_LABELS.en;

  const [radarState, setRadarState] = useState<{
    northX: number;
    northY: number;
    roads: { id: string; x1: number; y1: number; x2: number; y2: number }[];
    riverPoly: string;
    dots: RadarDot[];
    keliMarker: { sx: number; sy: number; clamped: boolean };
    mandirMarker: { sx: number; sy: number; clamped: boolean };
  }>({
    northX: RADAR_CENTER,
    northY: 9,
    roads: [],
    riverPoly: '',
    dots: [],
    keliMarker: { sx: RADAR_CENTER, sy: RADAR_CENTER, clamped: false },
    mandirMarker: { sx: RADAR_CENTER, sy: RADAR_CENTER, clamped: false },
  });

  useEffect(() => {
    const update = () => {
      const { playerX, playerZ, camYaw } = minimapRef.current;
      const forwardX = Math.sin(camYaw);
      const forwardZ = -Math.cos(camYaw);
      const rightX = Math.cos(camYaw);
      const rightZ = Math.sin(camYaw);

      const toRadarUnclamped = (wx: number, wz: number) => {
        const dx = wx - playerX;
        const dz = wz - playerZ;
        const rx = dx * rightX + dz * rightZ;
        const ry = -(dx * forwardX + dz * forwardZ);
        return {
          sx: RADAR_CENTER + (rx / RADAR_RANGE) * RADAR_PIXEL_RADIUS,
          sy: RADAR_CENTER + (ry / RADAR_RANGE) * RADAR_PIXEL_RADIUS,
        };
      };

      const toRadar = (wx: number, wz: number, inset = 3) => {
        const dx = wx - playerX;
        const dz = wz - playerZ;
        const rx = dx * rightX + dz * rightZ;
        const ry = -(dx * forwardX + dz * forwardZ);
        let px = (rx / RADAR_RANGE) * RADAR_PIXEL_RADIUS;
        let py = (ry / RADAR_RANGE) * RADAR_PIXEL_RADIUS;
        const dist = Math.hypot(px, py);
        const maxR = RADAR_PIXEL_RADIUS - inset;
        let clamped = false;
        if (dist > maxR) {
          const clamp = maxR / dist;
          px *= clamp;
          py *= clamp;
          clamped = true;
        }
        return { sx: RADAR_CENTER + px, sy: RADAR_CENTER + py, clamped };
      };

      const roadDefs: [string, number, number, number, number][] = [
        ['r-west', -6, -42, -6, 42],
        ['r-east', 30, -42, 30, 42],
        ['r-mid', -10, 2.5, 44, 2.5],
        ['r-north', -6, -24, 44, -24],
        ['r-south', -6, 26, 44, 26],
      ];
      const roads = roadDefs.map(([id, wx1, wz1, wx2, wz2]) => {
        const a = toRadarUnclamped(wx1, wz1);
        const b = toRadarUnclamped(wx2, wz2);
        return { id, x1: a.sx, y1: a.sy, x2: b.sx, y2: b.sy };
      });

      // Yamuna river strip on west side (x <= -14.5)
      const r1 = toRadarUnclamped(-14.5, -55);
      const r2 = toRadarUnclamped(-14.5, 55);
      const r3 = toRadarUnclamped(-65, 55);
      const r4 = toRadarUnclamped(-65, -55);
      const riverPoly = `${r1.sx},${r1.sy} ${r2.sx},${r2.sy} ${r3.sx},${r3.sy} ${r4.sx},${r4.sy}`;

      const dots: RadarDot[] = [];

      // Lotus Fountain Courtyard Center
      const ft = toRadar(1.2, -10);
      dots.push({ id: 'fountain', sx: ft.sx, sy: ft.sy, color: '#0284C7', size: 5 });

      // Seva spots
      for (const sv of SEVA_SPOTS) {
        const p = toRadar(sv.x, sv.z);
        dots.push({ id: sv.id, sx: p.sx, sy: p.sy, color: '#10B981', size: 4.5 });
      }

      // Unguided Seekers
      for (const sk of SEEKER_SCENARIOS) {
        if (guidedSeekerIds.includes(sk.id)) continue;
        const p = toRadar(sk.x, sk.z);
        dots.push({ id: sk.id, sx: p.sx, sy: p.sy, color: '#EF4444', size: 4.5 });
      }

      // Explicit Named Key Landmarks: Radha Keli Kunj + Shri Radha Rani Mandir
      const kk = toRadar(16, -10, 6);
      const mandir = toRadar(RADHA_MANDIR_WORLD.x, RADHA_MANDIR_WORLD.z, 6);

      // North marker on rim
      const northX = RADAR_CENTER - Math.sin(camYaw) * (RADAR_SIZE / 2 - 8);
      const northY = RADAR_CENTER - Math.cos(camYaw) * (RADAR_SIZE / 2 - 8);

      setRadarState({
        northX,
        northY,
        roads,
        riverPoly,
        dots,
        keliMarker: kk,
        mandirMarker: mandir,
      });
    };

    update();
    const id = window.setInterval(update, 66);
    return () => window.clearInterval(id);
  }, [minimapRef, guidedSeekerIds]);

  return (
    <div className="flex flex-col items-start gap-1 select-none pointer-events-none">
      <div
        className="relative rounded-full bg-[#B9E2B6]/95 border-2 border-[#1F1A17] shadow-xl overflow-hidden"
        style={{ width: RADAR_SIZE, height: RADAR_SIZE }}
        aria-label="Vrindavan Minimap"
      >
        <svg width={RADAR_SIZE} height={RADAR_SIZE} className="block">
          {/* Sacred Yamuna River Band */}
          {radarState.riverPoly && (
            <polygon points={radarState.riverPoly} fill="#38BDF8" opacity="0.88" />
          )}

          {/* Roads */}
          {radarState.roads.map((r) => (
            <line
              key={r.id}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke="rgba(31,26,23,0.52)"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          ))}

          {/* Range Rings */}
          <circle
            cx={RADAR_CENTER}
            cy={RADAR_CENTER}
            r={RADAR_PIXEL_RADIUS * 0.56}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1"
          />
          <circle
            cx={RADAR_CENTER}
            cy={RADAR_CENTER}
            r={RADAR_PIXEL_RADIUS}
            fill="none"
            stroke="rgba(31,26,23,0.2)"
            strokeWidth="1"
          />

          {/* Minor Dots */}
          {radarState.dots.map((d) => (
            <circle
              key={d.id}
              cx={d.sx}
              cy={d.sy}
              r={d.size / 2}
              fill={d.color}
              stroke="#1F1A17"
              strokeWidth="1"
            />
          ))}

          {/* Radha Rani Mandir Pin (Crimson-Magenta + Gold Trim) */}
          <circle
            cx={radarState.mandirMarker.sx}
            cy={radarState.mandirMarker.sy}
            r={4.8}
            fill="#E11D48"
            stroke="#FEF08A"
            strokeWidth="1.5"
          />

          {/* Radha Keli Kunj Pin (Bright Saffron-Gold Home Marker) */}
          <rect
            x={radarState.keliMarker.sx - 4.5}
            y={radarState.keliMarker.sy - 4.5}
            width={9}
            height={9}
            rx={2}
            fill="#F59E0B"
            stroke="#1F1A17"
            strokeWidth="1.4"
          />

          {/* Player Direction Chevron */}
          <polygon
            points={`${RADAR_CENTER},${RADAR_CENTER - 6.5} ${RADAR_CENTER + 4.8},${RADAR_CENTER + 5.2} ${RADAR_CENTER},${RADAR_CENTER + 2.2} ${RADAR_CENTER - 4.8},${RADAR_CENTER + 5.2}`}
            fill="#FFFFFF"
            stroke="#1F1A17"
            strokeWidth="1.3"
          />
        </svg>

        {/* Live Landmark Labels Inside Radar */}
        <span
          className="absolute px-1 py-0.2 rounded bg-[#1F1A17]/90 text-amber-300 text-[7.5px] font-bold leading-tight whitespace-nowrap -translate-x-1/2 shadow"
          style={{
            left: Math.max(24, Math.min(RADAR_SIZE - 24, radarState.keliMarker.sx)),
            top: Math.max(10, Math.min(RADAR_SIZE - 18, radarState.keliMarker.sy + 6)),
          }}
        >
          {labels.keliKunj}
        </span>

        <span
          className="absolute px-1 py-0.2 rounded bg-[#4C0519]/90 text-rose-100 text-[7.5px] font-bold leading-tight whitespace-nowrap -translate-x-1/2 shadow"
          style={{
            left: Math.max(24, Math.min(RADAR_SIZE - 24, radarState.mandirMarker.sx)),
            top: Math.max(10, Math.min(RADAR_SIZE - 18, radarState.mandirMarker.sy + 6)),
          }}
        >
          {labels.radhaMandir}
        </span>

        {/* North indicator */}
        <span
          className="absolute text-[9px] font-extrabold text-white bg-[#1F1A17] rounded-full w-3.5 h-3.5 flex items-center justify-center leading-none border border-white/40"
          style={{
            left: radarState.northX - 7,
            top: radarState.northY - 7,
          }}
        >
          N
        </span>
      </div>

      {/* Compact Legend Strip under Minimap */}
      <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-[#1F1A17]/80 border border-white/20 text-[9.5px] font-semibold text-white">
        <span className="inline-flex items-center gap-1 text-amber-300">
          <span className="w-2 h-2 rounded-[2px] bg-[#F59E0B] border border-white/50" />
          {labels.keliKunj}
        </span>
        <span className="text-white/40">·</span>
        <span className="inline-flex items-center gap-1 text-rose-200">
          <span className="w-2 h-2 rounded-full bg-[#E11D48] border border-amber-200" />
          {labels.radhaMandir}
        </span>
      </div>
    </div>
  );
};
