import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Compass, Globe2, Layers, RotateCcw } from 'lucide-react';
import { CONSTELLATION_NODES } from '../data/nexusConfig';
import { ConstellationLayer, ConstellationNode, LensId } from '../types/nexus';
import { ThemeMode } from '../hooks/useTheme';

interface NexusConstellationProps {
  lens: LensId;
  accentHex: string;
  theme: ThemeMode;
  onEngageNode: (node: ConstellationNode) => void;
}

interface ProjectedPoint {
  node: ConstellationNode;
  x: number;
  y: number;
  z: number;
  scale: number;
  visible: boolean;
}

const LAYER_OPTIONS: { id: ConstellationLayer; label: string }[] = [
  { id: 'all', label: 'All Flows' },
  { id: 'competitions', label: 'Compete' },
  { id: 'leadership', label: 'Lead' },
  { id: 'entrepreneurship', label: 'Founders' },
  { id: 'summits', label: 'Global' },
];

const SHORT_CHIP_LABELS: Record<string, string> = {
  'delhi-ncr': 'Delhi',
  bengaluru: 'Bengaluru',
  mumbai: 'Mumbai',
  kolkata: 'Kolkata',
  hyderabad: 'Hyderabad',
  pune: 'Pune',
  chennai: 'Chennai',
  'malda-east': 'Malda',
  bhubaneswar: 'Bhubaneswar',
  jaipur: 'Jaipur',
  guwahati: 'Guwahati',
  singapore: 'Singapore',
  dubai: 'Dubai',
  london: 'London',
  geneva: 'Geneva',
};

const SCHEMATIC_SPHERE: Record<string, { x: number; y: number; z: number }> = {
  'delhi-ncr': { x: -0.08, y: -0.36, z: 0.93 },
  jaipur: { x: -0.30, y: -0.22, z: 0.93 },
  guwahati: { x: 0.42, y: -0.22, z: 0.88 },
  'malda-east': { x: 0.24, y: -0.15, z: 0.96 },
  kolkata: { x: 0.24, y: 0.06, z: 0.97 },
  bhubaneswar: { x: 0.14, y: 0.26, z: 0.95 },
  mumbai: { x: -0.38, y: 0.14, z: 0.91 },
  pune: { x: -0.23, y: 0.29, z: 0.93 },
  hyderabad: { x: -0.03, y: 0.23, z: 0.97 },
  bengaluru: { x: -0.15, y: 0.50, z: 0.85 },
  chennai: { x: 0.10, y: 0.52, z: 0.85 },
  dubai: { x: -0.74, y: -0.28, z: 0.61 },
  geneva: { x: -0.76, y: -0.58, z: 0.29 },
  london: { x: -0.60, y: -0.74, z: 0.30 },
  singapore: { x: 0.72, y: 0.44, z: 0.53 },
};

function getNodeVector(node: ConstellationNode) {
  const mapped = SCHEMATIC_SPHERE[node.id];
  if (mapped) {
    const len = Math.hypot(mapped.x, mapped.y, mapped.z) || 1;
    return { x: mapped.x / len, y: mapped.y / len, z: mapped.z / len };
  }
  const latRad = (node.lat * Math.PI) / 180;
  const lonRad = ((node.lon - 78) * Math.PI) / 180;
  return {
    x: Math.cos(latRad) * Math.sin(lonRad),
    y: -Math.sin(latRad),
    z: Math.cos(latRad) * Math.cos(lonRad),
  };
}

function latLonToUnitSphere(lat: number, lon: number) {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = ((lon - 78) * Math.PI) / 180;
  return {
    x: Math.cos(latRad) * Math.sin(lonRad),
    y: -Math.sin(latRad),
    z: Math.cos(latRad) * Math.cos(lonRad),
  };
}

function rotatePoint(
  p: { x: number; y: number; z: number },
  rotY: number,
  rotX: number
) {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export const NexusConstellation: React.FC<NexusConstellationProps> = ({
  lens,
  accentHex,
  theme,
  onEngageNode,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [layer, setLayer] = useState<ConstellationLayer>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('delhi-ncr');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const rotationRef = useRef({ rotY: 0, rotX: 0.04 });
  const dragOverrideRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, rotY: 0, rotX: 0.04, moved: false });
  const projectedRef = useRef<ProjectedPoint[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    if (lens === 'founders') {
      setLayer('entrepreneurship');
    } else if (lens === 'colleges') {
      setLayer('leadership');
    } else {
      setLayer('all');
    }
  }, [lens]);

  const activeNodes = useMemo(() => {
    if (layer === 'all') return CONSTELLATION_NODES;
    return CONSTELLATION_NODES.filter((node) => node.layers.includes(layer));
  }, [layer]);

  const selectedNode = useMemo(() => {
    return (
      activeNodes.find((n) => n.id === selectedNodeId) ||
      activeNodes[0] ||
      CONSTELLATION_NODES[0]
    );
  }, [activeNodes, selectedNodeId]);

  const stateRef = useRef({
    activeNodes,
    accentHex,
    theme,
    isDragging,
    selectedId: selectedNode.id,
    hoveredId: hoveredNodeId,
  });

  stateRef.current = {
    activeNodes,
    accentHex,
    theme,
    isDragging,
    selectedId: selectedNode.id,
    hoveredId: hoveredNodeId,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = container.clientWidth;
    let height = container.clientHeight;

    const resize = () => {
      if (!container || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const render = () => {
      const {
        activeNodes: nodes,
        accentHex: accent,
        theme: currentTheme,
        isDragging: dragging,
        selectedId,
        hoveredId,
      } = stateRef.current;

      const isDark = currentTheme === 'dark';

      if (!prefersReducedMotion) {
        timeRef.current += 0.016;
        if (!dragging && !dragOverrideRef.current) {
          rotationRef.current.rotY = Math.sin(timeRef.current * 0.35) * 0.16;
          rotationRef.current.rotX = 0.04 + Math.cos(timeRef.current * 0.25) * 0.03;
        }
      }
      const time = timeRef.current;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.54;
      const radius = Math.min(width, height) * 0.39;

      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(244, 246, 251, 0.20)' : 'rgba(11, 15, 25, 0.20)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = isDark ? 'rgba(244, 246, 251, 0.14)' : 'rgba(11, 15, 25, 0.13)';
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const latitudes = [-45, -20, 5, 30, 55];
      latitudes.forEach((latDeg) => {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const unit = latLonToUnitSphere(latDeg, lon);
          const rot = rotatePoint(unit, rotationRef.current.rotY, rotationRef.current.rotX);
          if (rot.z > -0.05) {
            const px = cx + rot.x * radius;
            const py = cy + rot.y * radius;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = isDark ? 'rgba(244, 246, 251, 0.10)' : 'rgba(11, 15, 25, 0.10)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      const longitudes = [-90, -55, -20, 15, 50, 85];
      longitudes.forEach((lonOffset) => {
        ctx.beginPath();
        let started = false;
        for (let lat = -80; lat <= 80; lat += 10) {
          const unit = latLonToUnitSphere(lat, 78 + lonOffset);
          const rot = rotatePoint(unit, rotationRef.current.rotY, rotationRef.current.rotX);
          if (rot.z > -0.05) {
            const px = cx + rot.x * radius;
            const py = cy + rot.y * radius;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = isDark ? 'rgba(244, 246, 251, 0.09)' : 'rgba(11, 15, 25, 0.09)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });
      ctx.restore();

      const projected: ProjectedPoint[] = nodes.map((node) => {
        const unit = getNodeVector(node);
        const rot = rotatePoint(unit, rotationRef.current.rotY, rotationRef.current.rotX);
        const perspective = 1 / (1.85 - rot.z * 0.45);
        return {
          node,
          x: cx + rot.x * radius * 0.98,
          y: cy + rot.y * radius * 0.98,
          z: rot.z,
          scale: perspective,
          visible: rot.z > -0.35,
        };
      });

      projectedRef.current = projected;

      const anchor = projected.find((p) => p.node.id === 'delhi-ncr') || projected[0];

      if (anchor) {
        projected.forEach((pt, idx) => {
          if (pt.node.id === anchor.node.id) return;
          const bothFront = anchor.z > -0.2 && pt.z > -0.2;
          const midX = (anchor.x + pt.x) / 2;
          const midY = (anchor.y + pt.y) / 2 - (pt.node.tier === 'global-summit' ? 26 : 12);

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(anchor.x, anchor.y);
          ctx.quadraticCurveTo(midX, midY, pt.x, pt.y);
          const isHighlighted = pt.node.id === selectedId || pt.node.id === hoveredId;

          ctx.strokeStyle = isHighlighted
            ? accent
            : pt.node.tier === 'global-summit'
              ? isDark
                ? 'rgba(203, 213, 225, 0.48)'
                : 'rgba(11, 15, 25, 0.34)'
              : isDark
                ? 'rgba(255, 255, 255, 0.28)'
                : 'rgba(11, 15, 25, 0.22)';
          ctx.lineWidth = isHighlighted ? 2.1 : 1.1;
          ctx.globalAlpha = bothFront ? (isHighlighted ? 0.98 : 0.78) : 0.22;
          ctx.stroke();

          if (!prefersReducedMotion && bothFront) {
            const t = (time * 0.26 + idx * 0.19) % 1;
            const inv = 1 - t;
            const px = inv * inv * anchor.x + 2 * inv * t * midX + t * t * pt.x;
            const py = inv * inv * anchor.y + 2 * inv * t * midY + t * t * pt.y;
            ctx.beginPath();
            ctx.arc(px, py, isHighlighted ? 3.0 : 2.1, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.globalAlpha = 0.95;
            ctx.fill();
          }
          ctx.restore();
        });
      }

      const sorted = [...projected].sort((a, b) => a.z - b.z);
      sorted.forEach((pt) => {
        const isSelected = pt.node.id === selectedId;
        const isHovered = pt.node.id === hoveredId;
        const baseRadius =
          pt.node.tier === 'metro-hub'
            ? 5.0
            : pt.node.tier === 'global-summit'
              ? 4.6
              : 4.0;
        const r =
          (isSelected ? baseRadius + 2.2 : isHovered ? baseRadius + 1.4 : baseRadius) *
          (0.75 + pt.scale * 0.35);

        ctx.save();
        ctx.globalAlpha = pt.z > -0.2 ? 1 : 0.28;

        if (isSelected || isHovered) {
          const pulse = prefersReducedMotion ? 0 : Math.sin(time * 3.5) * 2.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r + 5.5 + pulse, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        if (isSelected) {
          ctx.fillStyle = accent;
        } else if (pt.node.tier === 'global-summit') {
          ctx.fillStyle = accent;
        } else if (pt.node.tier === 'metro-hub') {
          ctx.fillStyle = isDark ? '#F4F6FB' : '#0B0F19';
        } else {
          ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
        }
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1.5, r * 0.36), 0, Math.PI * 2);
        ctx.fillStyle = isSelected || pt.node.tier === 'global-summit' ? '#FFFFFF' : accent;
        ctx.fill();

        if (pt.z > 0.05) {
          const shortName = SHORT_CHIP_LABELS[pt.node.id] || pt.node.name.split(' ')[0];
          const labelRight =
            pt.node.id !== 'mumbai' &&
            pt.node.id !== 'jaipur' &&
            pt.node.id !== 'dubai' &&
            pt.node.id !== 'geneva' &&
            pt.node.id !== 'london';
          ctx.font = isSelected
            ? '700 10.5px "JetBrains Mono", monospace'
            : '500 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = labelRight ? 'left' : 'right';
          ctx.fillStyle = isSelected
            ? accent
            : isDark
              ? 'rgba(244, 246, 251, 0.90)'
              : 'rgba(11, 15, 25, 0.88)';
          ctx.fillText(shortName, pt.x + (labelRight ? r + 5 : -(r + 5)), pt.y + 3);
        }

        ctx.restore();
      });

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  const findNearestNode = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    let closest: ProjectedPoint | null = null;
    let bestDist = 28;
    for (const pt of projectedRef.current) {
      if (!pt.visible) continue;
      const dist = Math.hypot(pt.x - mx, pt.y - my);
      if (dist < bestDist) {
        bestDist = dist;
        closest = pt;
      }
    }
    return closest?.node ?? null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotY: rotationRef.current.rotY,
      rotX: rotationRef.current.rotX,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDragging) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragStartRef.current.moved = true;
        dragOverrideRef.current = true;
      }
      rotationRef.current.rotY = Math.max(
        -0.95,
        Math.min(0.95, dragStartRef.current.rotY + dx * 0.007)
      );
      rotationRef.current.rotX = Math.max(
        -0.55,
        Math.min(0.55, dragStartRef.current.rotX + dy * 0.006)
      );
      return;
    }

    const nearest = findNearestNode(e.clientX, e.clientY);
    setHoveredNodeId(nearest ? nearest.id : null);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsDragging(false);
    if (!dragStartRef.current.moved) {
      const clicked = findNearestNode(e.clientX, e.clientY);
      if (clicked) {
        setSelectedNodeId(clicked.id);
      }
    }
  };

  const resetView = () => {
    dragOverrideRef.current = false;
    rotationRef.current = { rotY: 0, rotX: 0.04 };
    setSelectedNodeId('delhi-ncr');
    setLayer('all');
  };

  return (
    <div
      id="constellation"
      className="relative flex flex-col rounded-2xl border hairline bg-surface shadow-architect overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline px-4 py-3 bg-canvas/70">
        <div className="flex items-center gap-2">
          <Globe2 className="h-4 w-4" style={{ color: accentHex }} />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
            Spatial Youth Constellation
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-subtle">
            · {activeNodes.length} Nodes
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle">
            <Compass className="h-3 w-3" />
            Drag to orbit · Click hub
          </span>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset constellation orientation"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border hairline bg-surface text-muted hover:text-ink transition-colors"
            title="Reset View"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b hairline px-3 py-2 bg-surface">
        <Layers className="h-3.5 w-3.5 text-subtle shrink-0 ml-0.5 mr-0.5" />
        {LAYER_OPTIONS.map((opt) => {
          const active = layer === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLayer(opt.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                active
                  ? 'text-white'
                  : 'text-muted hover:text-ink bg-canvas border hairline'
              }`}
              style={active ? { backgroundColor: accentHex } : undefined}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div
        ref={containerRef}
        className="relative h-[320px] sm:h-[345px] w-full architect-grid select-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setIsDragging(false);
            setHoveredNodeId(null);
          }}
          className={`h-full w-full touch-none ${
            isDragging ? 'cursor-grabbing' : hoveredNodeId ? 'cursor-pointer' : 'cursor-grab'
          }`}
          aria-label="Interactive 3D orbital map of InteractUp chapters across India and international youth summit cities"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1 max-w-[240px]">
          {activeNodes.slice(0, 5).map((node) => {
            const chipLabel = SHORT_CHIP_LABELS[node.id] || node.name.split(' ')[0];
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider border transition-colors ${
                  selectedNode.id === node.id
                    ? 'text-white border-transparent'
                    : 'bg-surface/95 text-muted hairline hover:text-ink'
                }`}
                style={
                  selectedNode.id === node.id ? { backgroundColor: accentHex } : undefined
                }
              >
                {chipLabel}
              </button>
            );
          })}
        </div>

        <div className="absolute right-3 top-3 hidden sm:flex flex-col gap-1 rounded-lg border hairline bg-surface/95 px-2.5 py-1.5 backdrop-blur-sm">
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted">
            <span className="h-2 w-2 rounded-full bg-ink dark:bg-white inline-block" />
            Metro Hubs
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted">
            <span className="h-2 w-2 rounded-full bg-slate-500 inline-block" />
            Tier-2/3 Bridges
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-muted">
            <span
              className="h-2 w-2 rounded-full inline-block"
              style={{ backgroundColor: accentHex }}
            />
            Global Summits
          </span>
        </div>
      </div>

      <div className="border-t hairline bg-canvas/85 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold text-ink">
                {selectedNode.name}
              </span>
              <span className="rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider lens-badge">
                {selectedNode.tier === 'global-summit'
                  ? 'Global Node'
                  : selectedNode.tier === 'tier2-corridor'
                    ? 'Tier-2/3 Bridge'
                    : 'National Hub'}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted leading-relaxed">
              {selectedNode.signalNote}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEngageNode(selectedNode)}
            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded-lg border hairline bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-ink hover:hairline-strong transition-colors"
          >
            <span>Engage</span>
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: accentHex }} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {selectedNode.activeTracks.map((track) => (
            <span
              key={track}
              className="rounded-md border hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
            >
              {track}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};