import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  RotateCcw,
  Search,
  ShieldCheck,
  Swords,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  ARENA_PLAYERS,
  INITIAL_ARENA_TILES,
  VERIFIED_CERTIFICATES,
} from '../data/nexusConfig';
import { ArenaHexTile, ArenaPlayer, CertificateRecord, InquiryContext } from '../types/nexus';

interface StreakArenaStudioProps {
  accentHex: string;
  onOpenInquiry: (ctx: InquiryContext) => void;
}

type SortKey = 'blocks' | 'events' | 'opponents';

function hexPolygonPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function tileCenter(q: number, r: number, radius: number) {
  const hexW = Math.sqrt(3) * radius;
  const x = 58 + q * (hexW + 2.5) + (r % 2 === 1 ? hexW / 2 : 0);
  const y = 48 + r * (radius * 1.54);
  return { x, y };
}

export const StreakArenaStudio: React.FC<StreakArenaStudioProps> = ({
  accentHex,
  onOpenInquiry,
}) => {
  const [tiles, setTiles] = useState<ArenaHexTile[]>(INITIAL_ARENA_TILES);
  const [players, setPlayers] = useState<ArenaPlayer[]>(ARENA_PLAYERS);
  const [selectedTileId, setSelectedTileId] = useState<string>('H-07');
  const [focusedPlayerId, setFocusedPlayerId] = useState<string | null>(null);
  const [duelBanner, setDuelBanner] = useState<string | null>(null);

  // Leaderboard state
  const [playerQuery, setPlayerQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('blocks');

  // Certificate verifier state
  const [certQuery, setCertQuery] = useState('');
  const [certStatus, setCertStatus] = useState<'idle' | 'found' | 'not-found'>('idle');
  const [matchedCert, setMatchedCert] = useState<CertificateRecord | null>(null);

  const playerMap = useMemo(() => {
    const map: Record<string, ArenaPlayer> = {};
    players.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [players]);

  const blockCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    players.forEach((p) => {
      counts[p.id] = 0;
    });
    tiles.forEach((t) => {
      if (t.ownerId) {
        counts[t.ownerId] = (counts[t.ownerId] || 0) + 1;
      }
    });
    return counts;
  }, [tiles, players]);

  const rankedPlayers = useMemo(() => {
    const q = playerQuery.trim().toLowerCase();
    const list = players.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.college.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      const blocksDiff = (blockCounts[b.id] || 0) - (blockCounts[a.id] || 0);
      const oppDiff = b.uniqueOpponents - a.uniqueOpponents;
      const evtDiff = b.centralEventsWon - a.centralEventsWon;
      if (sortBy === 'events') return evtDiff || blocksDiff || oppDiff;
      if (sortBy === 'opponents') return oppDiff || blocksDiff || evtDiff;
      return blocksDiff || oppDiff || evtDiff;
    });
  }, [players, playerQuery, sortBy, blockCounts]);

  const selectedTile = tiles.find((t) => t.id === selectedTileId) || tiles[0];
  const selectedOwner = selectedTile.ownerId ? playerMap[selectedTile.ownerId] : null;

  const simulate1v1Duel = () => {
    // Pick a contested owned tile and transfer it to a challenger to demonstrate live conquest mechanics
    const ownedTiles = tiles.filter((t) => t.ownerId !== null);
    if (ownedTiles.length === 0) return;

    const targetTile =
      selectedTile.ownerId !== null
        ? selectedTile
        : ownedTiles[Math.floor(Math.random() * ownedTiles.length)];

    const defenderId = targetTile.ownerId!;
    const challengers = players.filter((p) => p.id !== defenderId);
    const winner = challengers[Math.floor(Math.random() * challengers.length)];
    const defender = playerMap[defenderId];

    setTiles((prev) =>
      prev.map((t) =>
        t.id === targetTile.id
          ? {
              ...t,
              ownerId: winner.id,
              originEvent: `1v1 Frontier Transfer · ${winner.name.split(' ')[0]} def. ${defender.name.split(' ')[0]}`,
            }
          : t
      )
    );
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === winner.id
          ? {
              ...p,
              challengeWins: p.challengeWins + 1,
              uniqueOpponents: p.uniqueOpponents + 1,
            }
          : p
      )
    );
    setSelectedTileId(targetTile.id);
    setFocusedPlayerId(winner.id);
    setDuelBanner(
      `Simulated 1v1 Duel: Block ${targetTile.id} transferred from ${defender.name} to ${winner.name}.`
    );
  };

  const resetArena = () => {
    setTiles(INITIAL_ARENA_TILES);
    setPlayers(ARENA_PLAYERS);
    setFocusedPlayerId(null);
    setSelectedTileId('H-07');
    setDuelBanner(null);
  };

  const runCertLookup = (rawId: string) => {
    const cleaned = rawId.trim().toUpperCase();
    setCertQuery(cleaned);
    if (!cleaned) {
      setCertStatus('idle');
      setMatchedCert(null);
      return;
    }
    const found = VERIFIED_CERTIFICATES.find((c) => c.id.toUpperCase() === cleaned) || null;
    setMatchedCert(found);
    setCertStatus(found ? 'found' : 'not-found');
    if (found) {
      setFocusedPlayerId(found.playerId);
      const firstOwned = tiles.find((t) => t.ownerId === found.playerId);
      if (firstOwned) setSelectedTileId(firstOwned.id);
    }
  };

  const mintedTotal = tiles.filter((t) => t.ownerId !== null).length;

  return (
    <section id="arena" className="border-b hairline py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-subtle">
              <Trophy className="h-3.5 w-3.5" style={{ color: accentHex }} />
              02 · InteractUp Streak Arena · Progressive Block Conquest
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Interactive Frontier Landmass &amp; Recruiter Credential Verifier.
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted">
              Central Event victories mint permanent blocks on InteractUp’s growing landmass; official
              1v1 challenges transfer territory between contenders. Click any hex or simulate a live
              1v1 transfer below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={simulate1v1Duel}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
              style={{ backgroundColor: accentHex }}
            >
              <Swords className="h-3.5 w-3.5" />
              <span>Simulate 1v1 Block Transfer</span>
            </button>
            <button
              type="button"
              onClick={resetArena}
              className="inline-flex items-center gap-1.5 rounded-xl border hairline-strong bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-elevated"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Map</span>
            </button>
          </div>
        </div>

        {duelBanner && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs font-medium text-ink lens-badge">
            <span>{duelBanner}</span>
            <span className="font-mono text-[10px] uppercase">Interactive Showcase Simulation</span>
          </div>
        )}

        {/* Top Grid: Interactive Hex Frontier Map (7 cols) + Exact-ID Verifier (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Frontier Landmass SVG */}
          <div className="lg:col-span-7 rounded-3xl border hairline bg-surface p-5 shadow-architect flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b hairline">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  Streak Arena Frontier Map · {mintedTotal}/{tiles.length} Blocks Minted
                </span>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-subtle">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-accent inline-block" />
                    Ownership Frontier
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full border border-ink/50 inline-block" />
                    Unclaimed Coast
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border hairline bg-canvas architect-grid p-3 overflow-x-auto">
                <svg
                  viewBox="0 0 430 238"
                  className="w-full min-w-[340px] h-auto select-none"
                  role="img"
                  aria-label="Interactive hexagonal Streak Arena territory conquest map"
                >
                  {tiles.map((tile) => {
                    const { x, y } = tileCenter(tile.q, tile.r, 26);
                    const owner = tile.ownerId ? playerMap[tile.ownerId] : null;
                    const isSelected = tile.id === selectedTile.id;
                    const isPlayerFocused =
                      focusedPlayerId !== null && tile.ownerId === focusedPlayerId;
                    const dimmed =
                      focusedPlayerId !== null &&
                      tile.ownerId !== null &&
                      tile.ownerId !== focusedPlayerId;

                    const fill = owner ? owner.colorHex : 'transparent';
                    const fillOpacity = owner
                      ? isSelected || isPlayerFocused
                        ? 0.92
                        : dimmed
                          ? 0.22
                          : 0.68
                      : 0.08;

                    return (
                      <g
                        key={tile.id}
                        onClick={() => {
                          setSelectedTileId(tile.id);
                          setFocusedPlayerId(tile.ownerId);
                        }}
                        className="cursor-pointer transition-opacity"
                      >
                        <polygon
                          points={hexPolygonPoints(x, y, 25)}
                          fill={fill}
                          fillOpacity={fillOpacity}
                          stroke={
                            isSelected
                              ? '#0B0F19'
                              : owner
                                ? owner.colorHex
                                : 'rgba(100, 116, 139, 0.45)'
                          }
                          strokeWidth={isSelected ? 2.6 : owner ? 1.4 : 1.1}
                          strokeDasharray={owner ? undefined : '3 3'}
                        />
                        <text
                          x={x}
                          y={y + 3}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight={isSelected ? '700' : '600'}
                          fill={owner && !dimmed ? '#FFFFFF' : 'rgb(var(--text-secondary-rgb))'}
                        >
                          {tile.id}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Active Tile Inspector */}
            <div className="mt-4 rounded-2xl border hairline bg-canvas p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-ink">
                    Block {selectedTile.id}
                  </span>
                  {selectedOwner ? (
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-white"
                      style={{ backgroundColor: selectedOwner.colorHex }}
                    >
                      Owned by {selectedOwner.name}
                    </span>
                  ) : (
                    <span className="rounded-full border hairline bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                      Open Coastal Frontier
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">
                  Origin: <span className="text-ink font-medium">{selectedTile.originEvent}</span>
                  {selectedOwner ? ` · ${selectedOwner.college}` : ''}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenInquiry({
                    lens: 'students',
                    subject: `Streak Arena Contender Entry (Block ${selectedTile.id})`,
                    prefilledNotes: `Interested in joining InteractUp Central Events & 1v1 Streak Arena challenges.`,
                  })
                }
                className="shrink-0 rounded-xl border hairline-strong bg-surface px-3 py-2 text-xs font-semibold text-ink hover:bg-elevated"
              >
                Enter Next Central Event
              </button>
            </div>
          </div>

          {/* Recruiter & HR Exact-ID Certificate Verifier */}
          <div className="lg:col-span-5 rounded-3xl border hairline bg-surface p-6 shadow-architect flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider lens-badge">
                <ShieldCheck className="h-3 w-3" />
                HR, Colleges &amp; Recruiter Verifier
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-ink">
                Verify Certificate by Exact ID
              </h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Exact alphanumeric ID lookup prevents duplicate-name confusion and highlights the
                verified holder’s contiguous territory right on the Frontier Map.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCertLookup(certQuery);
                }}
                className="mt-4 flex gap-2"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" />
                  <input
                    type="text"
                    value={certQuery}
                    onChange={(e) => setCertQuery(e.target.value)}
                    placeholder="e.g. IU-CERT-2026-0001"
                    className="w-full rounded-xl border hairline bg-canvas pl-8 pr-3 py-2.5 font-mono text-xs text-ink placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: accentHex }}
                >
                  Verify
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] text-subtle">Sample IDs:</span>
                {VERIFIED_CERTIFICATES.slice(0, 3).map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => runCertLookup(cert.id)}
                    className="rounded-md border hairline bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted hover:text-ink"
                  >
                    {cert.id}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                {certStatus === 'found' && matchedCert && (
                  <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {matchedCert.status}
                      </span>
                      <span className="font-mono text-[10px] text-muted">{matchedCert.id}</span>
                    </div>
                    <div className="mt-2 font-display text-base font-bold text-ink">
                      {matchedCert.holderName}
                    </div>
                    <div className="text-xs text-muted">{matchedCert.track}</div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t hairline text-[11px] font-mono text-muted">
                      <span>{matchedCert.institution}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-ink">
                        <Award className="h-3 w-3" style={{ color: accentHex }} />
                        {blockCounts[matchedCert.playerId] ?? matchedCert.streakBlocks} Live Blocks
                      </span>
                    </div>
                  </div>
                )}

                {certStatus === 'not-found' && (
                  <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 flex items-start gap-2.5">
                    <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-ink">
                      No active credential matches <span className="font-mono font-bold">{certQuery}</span>. Check exact ID formatting or click a sample ID above.
                    </div>
                  </div>
                )}

                {certStatus === 'idle' && (
                  <div className="rounded-2xl border hairline bg-canvas p-4 text-xs text-muted leading-relaxed">
                    Click any sample ID above to inspect instant verification + synchronized
                    territory highlighting on the Frontier Map.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t hairline font-mono text-[10px] text-subtle">
              Illustrative Season 2026 showcase registry · API-ready via{' '}
              <span className="text-ink">nexusConfig.ts</span>.
            </div>
          </div>
        </div>

        {/* Bottom Row: Live Searchable & Sortable Conquest Leaderboard */}
        <div className="rounded-3xl border hairline bg-surface p-5 sm:p-6 shadow-architect">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b hairline">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Conquest Leaderboard (Illustrative Season Showcase)
              </h3>
              <p className="text-xs text-muted">
                Official ranking order: Blocks Owned → Unique Opponents Defeated → Central Events Won. Click any row to spotlight their territory.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-subtle" />
                <input
                  type="text"
                  value={playerQuery}
                  onChange={(e) => setPlayerQuery(e.target.value)}
                  placeholder="Filter player or chapter..."
                  className="rounded-xl border hairline bg-canvas pl-8 pr-3 py-1.5 text-xs text-ink placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort conquest leaderboard"
                className="rounded-xl border hairline bg-canvas px-3 py-1.5 font-mono text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="blocks">Sort: Official Rank (Blocks)</option>
                <option value="opponents">Sort: Unique Opponents</option>
                <option value="events">Sort: Central Events Won</option>
              </select>

              {focusedPlayerId && (
                <button
                  type="button"
                  onClick={() => setFocusedPlayerId(null)}
                  className="rounded-xl border hairline bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-muted hover:text-ink"
                >
                  Show All
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b hairline font-mono text-[10px] uppercase tracking-wider text-subtle">
                  <th className="py-2.5 pr-3">Rank</th>
                  <th className="py-2.5 pr-3">Contender</th>
                  <th className="py-2.5 pr-3">Chapter / City</th>
                  <th className="py-2.5 pr-3 text-right">Blocks Owned</th>
                  <th className="py-2.5 pr-3 text-right">Central Events</th>
                  <th className="py-2.5 pr-3 text-right">Unique Opponents</th>
                  <th className="py-2.5 text-right">Verify ID</th>
                </tr>
              </thead>
              <tbody className="divide-y hairline text-xs">
                {rankedPlayers.map((player, index) => {
                  const focused = focusedPlayerId === player.id;
                  return (
                    <tr
                      key={player.id}
                      onClick={() => setFocusedPlayerId(focused ? null : player.id)}
                      className={`cursor-pointer transition-colors ${
                        focused ? 'bg-elevated' : 'hover:bg-canvas'
                      }`}
                    >
                      <td className="py-3 pr-3 font-mono font-bold text-ink">
                        #0{index + 1}
                      </td>
                      <td className="py-3 pr-3">
                        <span className="inline-flex items-center gap-2 font-semibold text-ink">
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: player.colorHex }}
                          />
                          {player.name}
                        </span>
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {player.college} · {player.city}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono font-bold text-ink">
                        {blockCounts[player.id] || 0}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono text-muted">
                        {player.centralEventsWon}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono text-muted">
                        {player.uniqueOpponents}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            runCertLookup(player.certificateId);
                          }}
                          className="rounded-lg border hairline bg-canvas px-2 py-1 font-mono text-[10px] font-semibold text-ink hover:hairline-strong"
                        >
                          {player.certificateId}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
