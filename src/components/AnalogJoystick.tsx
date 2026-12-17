import React, { useRef, useState } from 'react';

interface AnalogJoystickProps {
  joystickRef: React.MutableRefObject<{ x: number; y: number }>;
  onInteractStart?: () => void;
}

const OUTER_SIZE = 104;
const KNOB_SIZE = 44;
const MAX_OFFSET = (OUTER_SIZE - KNOB_SIZE) / 2;

export const AnalogJoystick: React.FC<AnalogJoystickProps> = ({
  joystickRef,
  onInteractStart,
}) => {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const activePointerRef = useRef<number | null>(null);
  const [knobPos, setKnobPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const updateFromClient = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > MAX_OFFSET) {
      const scale = MAX_OFFSET / dist;
      dx *= scale;
      dy *= scale;
    }
    setKnobPos({ x: dx, y: dy });
    joystickRef.current.x = dx / MAX_OFFSET;
    joystickRef.current.y = dy / MAX_OFFSET;
  };

  const resetStick = () => {
    activePointerRef.current = null;
    setKnobPos({ x: 0, y: 0 });
    joystickRef.current.x = 0;
    joystickRef.current.y = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    activePointerRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    onInteractStart?.();
    updateFromClient(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerRef.current !== e.pointerId) return;
    e.preventDefault();
    updateFromClient(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerRef.current !== e.pointerId) return;
    e.preventDefault();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    resetStick();
  };

  return (
    <div
      ref={baseRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Movement Analog Stick"
      className="relative rounded-full bg-[#1F1A17]/40 border-2 border-white/30 flex items-center justify-center touch-none select-none cursor-grab active:cursor-grabbing shadow-md"
      style={{ width: OUTER_SIZE, height: OUTER_SIZE }}
    >
      {/* Inner guide ring */}
      <div className="w-12 h-12 rounded-full border border-white/15 pointer-events-none" />
      {/* Draggable dark inner thumb knob */}
      <div
        className="absolute rounded-full bg-[#1F1A17]/80 border-2 border-white/50 shadow-md pointer-events-none"
        style={{
          width: KNOB_SIZE,
          height: KNOB_SIZE,
          transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
        }}
      />
    </div>
  );
};
