import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, ArrowRight, Compass, Network } from 'lucide-react';
import { ECOSYSTEM_BRIDGE_NODES, LENS_CONFIGS } from '../data/nexusConfig';
import { LensId } from '../types/nexus';

interface EcosystemBridgeMatrixProps {
  activeLens: LensId;
  onSelectLens: (lens: LensId) => void;
}

export const EcosystemBridgeMatrix: React.FC<EcosystemBridgeMatrixProps> = ({
  activeLens,
  onSelectLens,
}) => {
  const [focusedId, setFocusedId] = useState<LensId>(activeLens);

  useEffect(() => {
    setFocusedId(activeLens);
  }, [activeLens]);

  const focusedNode =
    ECOSYSTEM_BRIDGE_NODES.find((node) => node.id === focusedId) || ECOSYSTEM_BRIDGE_NODES[0];
  const focusedCfg = LENS_CONFIGS[focusedNode.id];

  return (
    <section id="bridge" className="border-b hairline bg-elevated/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-subtle">
              <Network className="h-3.5 w-3.5" style={{ color: focusedCfg.accentHex }} />
              05 · Four-Way Ecosystem Bridge Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              How InteractUp compounds value across all four stakeholders.
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted">
              Select or hover any stakeholder pillar below to inspect its exact outbound contributions
              and inbound gains across the rest of the InteractUp network.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectLens(focusedNode.id);
              document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="self-start lg:self-auto inline-flex items-center gap-2 rounded-xl border hairline-strong bg-surface px-4 py-2.5 text-xs font-semibold text-ink hover:bg-canvas transition-colors"
          >
            <Compass className="h-3.5 w-3.5" style={{ color: focusedCfg.accentHex }} />
            <span>Switch Site Lens to {focusedCfg.shortLabel}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {ECOSYSTEM_BRIDGE_NODES.map((node, index) => {
            const cfg = LENS_CONFIGS[node.id];
            const isSelected = node.id === focusedNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setFocusedId(node.id)}
                onMouseEnter={() => setFocusedId(node.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'bg-surface shadow-architect'
                    : 'bg-canvas/70 hairline hover:bg-surface'
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: cfg.accentHex,
                        boxShadow: `0 0 0 1px ${cfg.accentHex}`,
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: isSelected ? cfg.accentHex : 'rgb(var(--text-tertiary-rgb))' }}
                  >
                    Node 0{index + 1}
                  </span>
                  {activeLens === node.id && (
                    <span className="rounded px-1.5 py-0.5 font-mono text-[9px] uppercase bg-elevated text-ink">
                      Active Lens
                    </span>
                  )}
                </div>
                <div className="mt-2 font-display text-base font-bold text-ink">{node.title}</div>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">{node.roleSummary}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl border hairline bg-surface p-5 sm:p-7 shadow-architect">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b hairline">
            <div className="flex items-center gap-2">
              <ArrowLeftRight className="h-4 w-4" style={{ color: focusedCfg.accentHex }} />
              <span className="font-display text-base sm:text-lg font-bold text-ink">
                Bidirectional Flows for {focusedNode.title}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
              3 Live Ecosystem Couplings
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {focusedNode.flows.map((flow) => {
              const targetCfg = LENS_CONFIGS[flow.target];
              return (
                <div
                  key={flow.target}
                  className="rounded-2xl border hairline bg-canvas p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink">
                      {targetCfg.label}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: targetCfg.accentHex }}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border hairline bg-surface p-3">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        <ArrowRight
                          className="h-3 w-3"
                          style={{ color: focusedCfg.accentHex }}
                        />
                        <span>Contributes To {targetCfg.shortLabel}</span>
                      </div>
                      <p className="mt-1 text-xs text-ink leading-relaxed">{flow.outbound}</p>
                    </div>

                    <div className="rounded-xl border hairline bg-surface p-3">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        <ArrowRight
                          className="h-3 w-3 rotate-180"
                          style={{ color: targetCfg.accentHex }}
                        />
                        <span>Receives From {targetCfg.shortLabel}</span>
                      </div>
                      <p className="mt-1 text-xs text-ink leading-relaxed">{flow.inbound}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
