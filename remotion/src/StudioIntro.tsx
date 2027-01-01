import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  bg: "#080D18",
  panel: "#111B2C",
  ink: "#F4F7FB",
  muted: "#9AA9BC",
  cyan: "#62E5F5",
  violet: "#9A83FF",
  line: "rgba(150,190,220,.18)",
};

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export const StudioIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 110, mass: 0.8 } });
  const subIn = spring({ frame: frame - 42, fps, config: { damping: 20, stiffness: 95 } });
  const orbit = frame / fps;
  const lineProgress = interpolate(frame, [55, 145], [0, 1], clamp);
  const cardIn = spring({ frame: frame - 155, fps, config: { damping: 17, stiffness: 90 } });
  const outro = interpolate(frame, [390, 449], [1, 0.72], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, color: C.ink, fontFamily: "Arial, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{
        opacity: 0.45,
        backgroundImage: `linear-gradient(${(frame * 0.18) % 360}deg, transparent 0%, rgba(98,229,245,.07) 45%, transparent 72%)`,
      }} />
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: 80 + i * 120, top: 0, bottom: 0,
          width: 1, background: C.line, opacity: 0.5,
        }} />
      ))}
      <div style={{
        position: "absolute", width: 700, height: 700, borderRadius: "50%",
        border: `1px solid ${C.line}`, left: 190, top: 450,
        transform: `rotate(${orbit * 7}deg) scale(${1 + Math.sin(orbit * 1.1) * 0.025})`,
      }} />
      <div style={{
        position: "absolute", width: 470, height: 470, borderRadius: "50%",
        border: `1px dashed rgba(98,229,245,.24)`, left: 305, top: 565,
        transform: `rotate(${-orbit * 13}deg)`,
      }} />
      <div style={{
        position: "absolute", left: 490 + Math.cos(orbit * 1.2) * 300,
        top: 800 + Math.sin(orbit * 1.2) * 300,
        width: 16, height: 16, borderRadius: "50%", background: C.cyan,
        boxShadow: "0 0 32px rgba(98,229,245,.9)",
      }} />
      <div style={{
        position: "absolute", left: 90, right: 90, top: 570,
        transform: `translateY(${(1 - titleIn) * 80}px)`,
        opacity: titleIn * outro,
      }}>
        <div style={{ color: C.cyan, fontSize: 25, fontWeight: 700, letterSpacing: 8, marginBottom: 35 }}>
          MOTION DESIGN SYSTEM
        </div>
        <div style={{ fontSize: 104, lineHeight: 0.98, fontWeight: 800, letterSpacing: -5 }}>
          MAKE<br />IDEAS<br /><span style={{ color: C.cyan }}>MOVE.</span>
        </div>
        <div style={{ marginTop: 42, fontSize: 30, color: C.muted, opacity: subIn }}>
          A modular studio for visual storytelling.
        </div>
      </div>
      <div style={{
        position: "absolute", left: 90, right: 90, bottom: 240, height: 250,
        borderRadius: 28, border: `1px solid rgba(98,229,245,.26)`,
        background: "linear-gradient(135deg, rgba(17,27,44,.94), rgba(17,27,44,.58))",
        padding: 38, boxSizing: "border-box",
        transform: `translateY(${(1 - cardIn) * 90}px)`, opacity: cardIn,
        boxShadow: "0 30px 100px rgba(0,0,0,.28)",
      }}>
        <div style={{ color: C.muted, fontSize: 21, letterSpacing: 5, marginBottom: 18 }}>DESIGN • MOTION • STORY</div>
        <div style={{ fontSize: 38, fontWeight: 700 }}>Premium Motion Studio</div>
        <div style={{ height: 5, marginTop: 30, background: "rgba(255,255,255,.09)", borderRadius: 9 }}>
          <div style={{ width: `${lineProgress * 100}%`, height: "100%", borderRadius: 9, background: `linear-gradient(90deg, ${C.cyan}, ${C.violet})` }} />
        </div>
      </div>
      <div style={{
        position: "absolute", bottom: 90, left: 90, right: 90,
        display: "flex", justifyContent: "space-between", color: C.muted,
        fontSize: 18, letterSpacing: 3, opacity: outro,
      }}>
        <span>STORY FIRST</span><span>FRAME ACCURATE</span><span>30 FPS</span>
      </div>
    </AbsoluteFill>
  );
};
