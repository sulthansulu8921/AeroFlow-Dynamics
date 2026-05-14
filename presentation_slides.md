# AeroFlow Smart Grid Dashboard
### Technical Presentation — Architecture, Approach & Implementation
**Sulthan Shafeer · AeroFlow Assessment · May 2026**

---

## Slide 1 — The Challenge: What Was Asked

> "A good solution works. A great solution scales, adapts, and evolves."
> — The Mandate

### The Three Core Directives

| Area | Requirement |
|---|---|
| **State Orchestration** | Nested `Grid → Turbines → Sensors` state. 500ms time-step engine. |
| **High-Performance UI** | Memoized rendering, buttery smooth at 60FPS under high-frequency data. |
| **Interactive Simulation** | Manual turbine overrides, environmental presets, live telemetry chart. |
| **Visual Language** | Health-based status indicators, energy flow animations, live transitions. |

**Speaker Note**: This assessment tests how we think, not just how we code. My approach was to architect a system that is not only functional today but is ready to absorb future complexity — larger fleets, edge-device telemetry, and predictive analytics.

---

## Slide 2 — Our Approach: "The Elite Cockpit"

### Design Philosophy
Rather than building a standard dashboard with simple charts, I designed around the mental model of a **Mission Control Operator**:

- **Zero Visual Noise**: Deep near-black environment (`#02060b`) to reduce cognitive fatigue on long monitoring shifts.
- **Instant Situational Awareness**: Health-mapped color accents (Emerald = Optimal, Amber = Warning, Red = Critical) give operators an instant fleet-wide view.
- **High-Density Telemetry**: Side-by-side Recharts visualization for Power Generation (MWh) and Grid Stability + Thermal Stress.

### Visual Identity System

| Color Role | Value | Use Case |
|---|---|---|
| Background | `#02060b` | Global canvas |
| Panel | `rgba(10, 15, 25, 0.9)` | Glassmorphic panels |
| Optimal | `#6ee7b7` (Emerald-300) | Healthy turbines |
| Warning | `#fcd34d` (Amber-300) | Thermal stress or low RPM |
| Critical | `#fca5a5` (Red-300) | Fault or imminent shutdown |
| Data Line | `#7dd3fc` (Sky-300) | Power charts |

**Speaker Note**: Colors are deliberately desaturated from typical neon "cyber" palettes. This mirrors the design language of real industrial control systems (Bloomberg terminals, air traffic control, power grid operations centres).

---

## Slide 3 — Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│               AeroFlow OS Architecture              │
├────────────────┬────────────────────────────────────┤
│  SimulationEngine.ts  │  Zustand Store (gridStore)  │
│  - Physics calculations│  - Grid-level metrics      │
│  - Turbine states     │  - Turbine fleet array      │
│  - 500ms setInterval  │  - Temporal history buffer  │
├────────────────┴────────────────────────────────────┤
│               React Component Tree                  │
│  DashboardLayout → GlobalControls                   │
│               → TelemetryCharts                     │
│               → TurbineGrid → TurbineCard (×6)      │
│                             → TurbineModel (SVG)    │
└─────────────────────────────────────────────────────┘
```

### Key Architectural Decision: Decoupled Engine

The `SimulationEngine` class is **completely separate from React**. It runs on a `setInterval(fn, 500)` and directly calls a Zustand action to push the next state. This means:

1. Physics calculations never block the render thread.
2. The engine can be moved to a `Web Worker` in the future with zero React changes.
3. The state update is atomic — the entire fleet updates simultaneously.

**Speaker Note**: Many candidates would couple the simulation logic directly inside a `useEffect`. I separated them deliberately so the physics layer is independently testable, portable, and scalable.

---

## Slide 4 — State Orchestration (The Nested Machine)

### State Hierarchy

```typescript
// gridStore.ts — Zustand
interface GridState {
  windSpeed: number;
  autoPilot: boolean;
  history: HistoryPoint[];       // 60s rolling buffer
  turbines: TurbineState[];      // Fleet (default: 6)
}

interface TurbineState {
  id: string;
  health: 'optimal' | 'warning' | 'critical' | 'offline';
  powerOutputMW: number;
  rotationSpeed: number;
  stress: number;                // Thermal stress %
  online: boolean;
  manualOverride: boolean;
}
```

### 500ms Time-Step Logic

Every 500ms the engine:
1. Reads current `windSpeed` and applies stochastic variance (±2 m/s natural turbulence).
2. For each turbine: calculates physics (Betz's Law power curve approximation).
3. Applies health thresholds and determines if Auto-Pilot should intervene.
4. Pushes new state to Zustand → React re-renders only what changed.

**Speaker Note**: The 500ms heartbeat matches the industry standard for SCADA polling intervals, making this architecture directly applicable to a real-world IIoT context.

---

## Slide 5 — High-Performance Rendering

### The Problem
With 6 turbines each containing an animated SVG model, a 60-point Recharts canvas, and a telemetry log — an unoptimized dashboard would re-render everything on every 500ms tick.

### The Solution: Selective Memoization

```typescript
// TurbineCard.tsx
const TurbineCard = React.memo(({ turbine }) => {
  // Only re-renders when THIS turbine's state changes
});

// TurbineModel.tsx
const TurbineModel = React.memo(({ health, stress, online }) => {
  // Only re-renders when visual properties change
});

// TurbineGrid.tsx
const TurbineGrid = React.memo(() => {
  const turbines = useGridStore((s) => s.turbines);
  // Zustand selector ensures re-render only on turbines array change
});
```

### Result
- On each 500ms tick, only the **changed turbine cards** and **chart** re-render.
- `TurbineModel` SVG re-renders only when **health or stress status** changes, not continuously.
- The `TelemetryCharts` uses `animationDuration={0}` to prevent Recharts from looping animation on every point addition.

**Speaker Note**: This combination of React.memo + Zustand selector subscriptions + disabled chart animation is the critical "performance trifecta" for high-frequency dashboard applications.

---

## Slide 6 — Interactive Simulation Features

### Manual Controls

| Control | Action | Immediate Effect |
|---|---|---|
| **Auto-Pilot Toggle** | Disables automated recovery logic | Turbines no longer self-heal |
| **Turbine Shutdown** | Sets `online: false` on `manualOverride: true` | That turbine's MW output → 0, grid stability drops |
| **Maintenance Mode** | Sets turbine to reduced-capacity mode | Partial output, stress monitoring continues |
| **Reset** | Clears all manual overrides | Full fleet brought back to auto-managed state |

### Environmental Presets

| Preset | Wind Speed | Expected Outcome |
|---|---|---|
| **Calm Day** | 6 m/s | Low RPM, partial output (~40% capacity) |
| **Nominal Operations** | 12 m/s | Optimal output, full stability |
| **Storm Warning** | 28.5 m/s | Auto-Pilot triggers safe shutdown sequence |
| **Grid Peak** | 18 m/s | Max sustainable output, moderate stress |

**Speaker Note**: The "Storm Warning" preset is the most impressive — watch the Total Output chart drop immediately to 0MW, stability fall to 0%, and then on "Nominal Operations" see the grid self-heal turbine by turbine as wind normalizes.

---

## Slide 7 — Energy Flow & Visual Language

### Health-Based Color System
Each turbine's SVG model changes its entire visual presentation (fill, glow, accent) based on health:

```typescript
const getColors = () => {
  switch (health) {
    case 'optimal':  return { main: '#6ee7b7', soft: '#34d399' };
    case 'warning':  return { main: '#fcd34d', soft: '#fbbf24' };
    case 'critical': return { main: '#fca5a5', soft: '#f87171' };
    default:         return { main: '#475569', soft: '#334155' };
  }
};
```

### Energy Flow Animation
When a turbine is online, a CSS/SVG animated "energy flow" line pulses at the bottom of the card, visually linking the turbine's output to the central grid. The animation speed can be linked to RPM for data-driven visual feedback.

### Glassmorphism Panels
```css
.glass-panel {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.03) 0%,
    rgba(255, 255, 255, 0) 100%
  ), rgba(10, 15, 25, 0.9);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.8);
}
```

**Speaker Note**: The glassmorphism design adds perceived depth without GPU cost. The top-light border simulates a physical edge-lit display, which reinforces the "hardware" feel of a mission-critical monitoring system.

---

## Slide 8 — Scalability & Future Roadmap

### Current: Single-Threaded (6–100 turbines)
The existing `SimulationEngine.ts` handles the compute on the main thread. Suitable for demos, testing, and prototyping.

### Next Level: Web Workers (Unlimited Fleet)
```
Main Thread          Worker Thread
──────────           ─────────────
React Rendering  ←── State Updates
                 ──► Wind Speed Config
                      SimulationEngine (all physics)
                      History Buffering
```
Zero React refactoring required — only the `setInterval` call moves to the Worker.

### Future Features Pre-Wired
- **Predictive stress curves**: The 60-second history buffer is already structured for ML model consumption.
- **Alert system**: Event log infrastructure exists and is ready for severity classification and webhook triggers.
- **Multi-Farm Federation**: Zustand's store pattern can be replicated across multiple `GridState` instances for multi-site dashboards.

---

## Slide 9 — Summary

| Requirement | Solution | Status |
|---|---|---|
| 500ms Time-Step Engine | `SimulationEngine.ts` with `setInterval` | ✅ Implemented |
| Nested State Orchestration | Zustand `GridState → TurbineState[]` | ✅ Implemented |
| High-Performance UI | `React.memo` on all grid components | ✅ Implemented |
| 60-Second Rolling Chart | Temporal windowing in `TelemetryCharts` | ✅ Implemented |
| Manual Turbine Overrides | Per-card shutdown/maintenance toggles | ✅ Implemented |
| Auto-Pilot & Recovery | Automated health state machine | ✅ Implemented |
| Environmental Presets | Batch-update actions in `gridStore` | ✅ Implemented |
| Energy Flow Animation | CSS + SVG animated lines per turbine | ✅ Implemented |
| Professional Visual Language | Elite Cockpit palette + glassmorphism | ✅ Implemented |

> "A great solution scales, adapts, and evolves."
> — This architecture is ready for all three.
