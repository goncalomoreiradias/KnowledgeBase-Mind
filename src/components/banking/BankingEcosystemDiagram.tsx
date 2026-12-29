import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BANKING_PILLARS, MACRO_FLOW_LENSES } from '../../data/banking';
import type { BankingPillarId, MacroFlowLens } from '../../types/banking';

interface BankingEcosystemDiagramProps {
  onSelectPillar: (pillarId: BankingPillarId) => void;
  activeLensId: MacroFlowLens['id'];
  onChangeLens: (lensId: MacroFlowLens['id']) => void;
}

/**
 * Coordinates for the 6 pillars inside the sovereign architectural constellation (viewBox 920 x 420).
 * Top apex: Central Banking
 * Middle row: Commercial Banking (left) & Capital Markets (right)
 * Lower row: Payments & Clearing (left) & Investment & Asset Mgmt (right)
 * Bottom apex: Risk, Capital & Regulation
 */
const CLEAN_COORDS: Record<
  BankingPillarId,
  { x: number; y: number; w: number; h: number; cx: number; cy: number }
> = {
  'central-banking': { x: 340, y: 18, w: 240, h: 72, cx: 460, cy: 54 },
  'commercial-banking': { x: 28, y: 126, w: 232, h: 74, cx: 144, cy: 163 },
  'capital-markets': { x: 660, y: 126, w: 232, h: 74, cx: 776, cy: 163 },
  'payments-clearing': { x: 28, y: 260, w: 232, h: 74, cx: 144, cy: 297 },
  'investment-asset': { x: 660, y: 260, w: 232, h: 74, cx: 776, cy: 297 },
  'risk-regulation': { x: 340, y: 332, w: 240, h: 72, cx: 460, cy: 368 },
};

/**
 * Explicit collision-free quadratic Bezier curves + concise short badges for every directed lens edge.
 * All paths route cleanly around pillar boxes and the central Economia Real emblem.
 */
const EDGE_ROUTES: Record<
  string,
  { d: string; lx: number; ly: number; shortBadge: string; badgeW: number }
> = {
  'central-banking->commercial-banking': {
    d: 'M 340 58 Q 225 64 176 126',
    lx: 248,
    ly: 74,
    shortBadge: 'Reservas M0',
    badgeW: 88,
  },
  'commercial-banking->payments-clearing': {
    d: 'M 144 200 L 144 256',
    lx: 144,
    ly: 230,
    shortBadge: 'SEPA · Cartões',
    badgeW: 96,
  },
  'payments-clearing->central-banking': {
    d: 'M 260 278 Q 350 202 396 92',
    lx: 330,
    ly: 180,
    shortBadge: 'TIPS · TARGET2',
    badgeW: 102,
  },
  'central-banking->capital-markets': {
    d: 'M 580 58 Q 695 64 744 126',
    lx: 672,
    ly: 74,
    shortBadge: '€STR · Yields',
    badgeW: 92,
  },
  'capital-markets->commercial-banking': {
    d: 'M 660 156 Q 460 124 264 156',
    lx: 460,
    ly: 136,
    shortBadge: 'Swaps & Obrigações',
    badgeW: 122,
  },
  'investment-asset->capital-markets': {
    d: 'M 776 260 L 776 204',
    lx: 776,
    ly: 230,
    shortBadge: 'IPOs · Market Making',
    badgeW: 124,
  },
  'capital-markets->payments-clearing': {
    d: 'M 660 176 Q 460 288 264 288',
    lx: 460,
    ly: 288,
    shortBadge: 'Clearing CCP & CSD',
    badgeW: 122,
  },
  'investment-asset->payments-clearing': {
    d: 'M 660 306 Q 460 318 264 306',
    lx: 460,
    ly: 314,
    shortBadge: 'Custódia & DvP T+1',
    badgeW: 122,
  },
  'risk-regulation->commercial-banking': {
    d: 'M 340 364 Q 290 278 258 202',
    lx: 312,
    ly: 244,
    shortBadge: 'CET1 · LCR · IFRS 9',
    badgeW: 118,
  },
  'risk-regulation->capital-markets': {
    d: 'M 580 364 Q 630 278 662 202',
    lx: 608,
    ly: 244,
    shortBadge: 'MiFID II · VaR',
    badgeW: 96,
  },
  'central-banking->risk-regulation': {
    d: 'M 498 90 Q 564 211 498 330',
    lx: 556,
    ly: 211,
    shortBadge: 'Supervisão MUS',
    badgeW: 104,
  },
};

const BG_STRUCTURAL_PATHS = [
  'M 340 58 Q 225 64 176 126',
  'M 580 58 Q 695 64 744 126',
  'M 144 200 L 144 260',
  'M 776 200 L 776 260',
  'M 186 334 Q 250 370 340 368',
  'M 734 334 Q 670 370 580 368',
];

export const BankingEcosystemDiagram: React.FC<BankingEcosystemDiagramProps> = ({
  onSelectPillar,
  activeLensId,
  onChangeLens,
}) => {
  const [hoveredPillarId, setHoveredPillarId] = useState<BankingPillarId | null>(null);
  const activeLens =
    MACRO_FLOW_LENSES.find((l) => l.id === activeLensId) ?? MACRO_FLOW_LENSES[0];

  const hoveredPillar = hoveredPillarId
    ? BANKING_PILLARS.find((p) => p.id === hoveredPillarId) ?? null
    : null;

  return (
    <div className="rounded-[24px] bg-[#0B1F1A] text-[#F6F3EC] border border-[#0B1F1A] shadow-[0_24px_60px_-24px_rgba(11,31,26,0.55)] overflow-hidden">
      {/* Top Lens Control Bar */}
      <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D4B475]">
            Nível 1 · Arquitetura do Sistema Financeiro
          </div>
          <p className="text-xs sm:text-[13px] text-[#C5D1CC] mt-0.5 max-w-2xl leading-relaxed">
            {hoveredPillar ? (
              <>
                <strong className="text-[#F6F3EC]">{hoveredPillar.name}:</strong>{' '}
                {hoveredPillar.tagline}
              </>
            ) : (
              activeLens.summary
            )}
          </p>
        </div>

        {/* Lens Switcher */}
        <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-xl border border-white/[0.08] overflow-x-auto no-scrollbar shrink-0">
          {MACRO_FLOW_LENSES.map((lens) => {
            const isSelected = lens.id === activeLens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => onChangeLens(lens.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#D4B475] text-[#0B1F1A] font-semibold shadow-xs'
                    : 'text-[#B8C7C1] hover:text-[#F6F3EC] hover:bg-white/[0.05]'
                }`}
              >
                {lens.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sovereign SVG Constellation */}
      <div className="relative px-3 sm:px-6 pt-4 pb-3">
        <svg
          viewBox="0 0 920 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Mapa macro dos 6 pilares do sistema bancário e mercados financeiros"
        >
          <defs>
            <marker
              id="brass-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D4B475" />
            </marker>
          </defs>

          {/* Subtle meridian coordinates */}
          <circle
            cx="460"
            cy="211"
            r="148"
            stroke="rgba(212,180,117,0.11)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle cx="460" cy="211" r="68" stroke="rgba(246,243,236,0.07)" strokeWidth="1" />

          {/* Background Structural Perimeter Edges */}
          {BG_STRUCTURAL_PATHS.map((d, i) => (
            <path key={`bg-${i}`} d={d} stroke="rgba(246,243,236,0.09)" strokeWidth="1" />
          ))}

          {/* Active Lens Highlighted Flow Curves (drawn underneath cards and badges) */}
          {activeLens.edges.map((edge) => {
            const route = EDGE_ROUTES[`${edge.from}->${edge.to}`];
            if (!route) return null;
            return (
              <path
                key={`curve-${edge.from}-${edge.to}`}
                d={route.d}
                stroke="#D4B475"
                strokeWidth="1.9"
                strokeOpacity="0.88"
                markerEnd="url(#brass-arrow)"
              />
            );
          })}

          {/* Center Core Emblem: Economia Real (opaque fill prevents any line crossing behind text) */}
          <g>
            <circle
              cx="460"
              cy="211"
              r="46"
              fill="#0E2620"
              stroke="rgba(212,180,117,0.42)"
              strokeWidth="1.1"
            />
            <text
              x="460"
              y="205"
              textAnchor="middle"
              fill="#D4B475"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="0.16em"
            >
              SISTEMA
            </text>
            <text
              x="460"
              y="221"
              textAnchor="middle"
              fill="#F6F3EC"
              fontSize="12"
              fontFamily="Newsreader, Georgia, serif"
              fontStyle="italic"
            >
              Economia Real
            </text>
          </g>

          {/* Interactive 6 Pillar Plates */}
          {BANKING_PILLARS.map((pillar) => {
            const box = CLEAN_COORDS[pillar.id];
            const isInLens = activeLens.activePillarIds.includes(pillar.id);
            const isHovered = hoveredPillarId === pillar.id;
            const topicCount = pillar.subAreas.reduce((s, a) => s + a.topics.length, 0);

            return (
              <g
                key={pillar.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectPillar(pillar.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPillar(pillar.id);
                  }
                }}
                onMouseEnter={() => setHoveredPillarId(pillar.id)}
                onMouseLeave={() => setHoveredPillarId(null)}
                className="cursor-pointer outline-none"
                style={{ opacity: isInLens || isHovered ? 1 : 0.54, transition: 'opacity 240ms ease' }}
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx="13"
                  fill={isHovered ? '#173A30' : '#102B24'}
                  stroke={
                    isHovered
                      ? '#D4B475'
                      : isInLens
                      ? 'rgba(212,180,117,0.55)'
                      : 'rgba(246,243,236,0.14)'
                  }
                  strokeWidth={isHovered ? '1.6' : '1.1'}
                />

                <text
                  x={box.x + 14}
                  y={box.y + 21}
                  fill="#D4B475"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.14em"
                >
                  {pillar.roman} · {pillar.code}
                </text>

                <text
                  x={box.x + box.w - 14}
                  y={box.y + 21}
                  textAnchor="end"
                  fill="#9CB5AC"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pillar.anchorMetric.value}
                </text>

                <text
                  x={box.x + 14}
                  y={box.y + 42}
                  fill="#F6F3EC"
                  fontSize="13.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                >
                  {pillar.shortName}
                </text>

                <text
                  x={box.x + 14}
                  y={box.y + 59}
                  fill={isHovered ? '#D4B475' : '#8FA89F'}
                  fontSize="9.5"
                  fontFamily="Inter, sans-serif"
                >
                  {topicCount} mecanismos · clicar para descer →
                </text>
              </g>
            );
          })}

          {/* Crisp Non-Overlapping Edge Badges (rendered on top in clean open corridors) */}
          {activeLens.edges.map((edge) => {
            const route = EDGE_ROUTES[`${edge.from}->${edge.to}`];
            if (!route) return null;
            return (
              <g key={`badge-${edge.from}-${edge.to}`} className="pointer-events-none">
                <rect
                  x={route.lx - route.badgeW / 2}
                  y={route.ly - 10}
                  width={route.badgeW}
                  height="20"
                  rx="6"
                  fill="#0B1F1A"
                  stroke="rgba(212,180,117,0.6)"
                  strokeWidth="0.95"
                />
                <text
                  x={route.lx}
                  y={route.ly + 3.2}
                  textAnchor="middle"
                  fill="#F0DDB2"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                  fontWeight="500"
                >
                  {route.shortBadge}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Full-Text Active Flow Legend Strip (zero truncation!) */}
      <div className="px-5 sm:px-7 py-3.5 bg-white/[0.03] border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {activeLens.edges.map((edge, idx) => {
          const fromP = BANKING_PILLARS.find((p) => p.id === edge.from);
          const toP = BANKING_PILLARS.find((p) => p.id === edge.to);
          if (!fromP || !toP) return null;
          return (
            <div
              key={`legend-${edge.from}-${edge.to}`}
              className="flex items-start gap-2.5 text-[11.5px]"
            >
              <span className="font-mono text-[10px] text-[#D4B475] mt-0.5 shrink-0">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[#F6F3EC] font-medium">
                  <span className="truncate">{fromP.shortName}</span>
                  <ArrowRight className="w-3 h-3 text-[#D4B475] shrink-0" />
                  <span className="truncate">{toP.shortName}</span>
                </div>
                <div className="text-[11px] text-[#9CB5AC] leading-snug mt-0.5">{edge.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Compact bespoke Sovereign Financial Constellation artwork for the Home Edition II Folio.
 */
export const BankingHomeArtwork: React.FC<{ activePillarIdx: number | null }> = ({
  activePillarIdx,
}) => {
  const lit = (idx: number) => activePillarIdx === null || activePillarIdx === idx;

  return (
    <svg
      viewBox="0 0 380 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      aria-hidden="true"
    >
      {/* Subtle ledger axis lines */}
      <line x1="20" y1="54" x2="360" y2="54" stroke="rgba(246,243,236,0.06)" strokeWidth="1" />
      <line x1="20" y1="115" x2="360" y2="115" stroke="rgba(246,243,236,0.06)" strokeWidth="1" />
      <line x1="20" y1="176" x2="360" y2="176" stroke="rgba(246,243,236,0.06)" strokeWidth="1" />

      {/* Yield curve silhouette in the background */}
      <path
        d="M 24 176 C 88 168, 140 138, 198 122 C 254 106, 306 88, 356 64"
        stroke="rgba(212,180,117,0.32)"
        strokeWidth="1.35"
        strokeDasharray="3 3"
      />
      <path
        d="M 24 176 C 88 168, 140 138, 198 122 C 254 106, 306 88, 356 64 L 356 206 L 24 206 Z"
        fill="url(#sovereignYieldFill)"
      />
      <defs>
        <linearGradient
          id="sovereignYieldFill"
          x1="190"
          y1="64"
          x2="190"
          y2="206"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D4B475" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0B1F1A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Concentric depth rings representing Level 1 → Level 4 drill-down */}
      <circle cx="190" cy="115" r="82" stroke="rgba(246,243,236,0.09)" strokeWidth="1" />
      <circle cx="190" cy="115" r="56" stroke="rgba(212,180,117,0.22)" strokeWidth="1" />

      {/* Connecting capital vectors */}
      <line
        x1="190"
        y1="42"
        x2="190"
        y2="82"
        stroke={lit(0) ? '#D4B475' : 'rgba(246,243,236,0.16)'}
        strokeWidth="1.2"
      />
      <line
        x1="78"
        y1="115"
        x2="156"
        y2="115"
        stroke={lit(1) ? '#D4B475' : 'rgba(246,243,236,0.16)'}
        strokeWidth="1.2"
      />
      <line
        x1="224"
        y1="115"
        x2="302"
        y2="115"
        stroke={lit(2) ? '#D4B475' : 'rgba(246,243,236,0.16)'}
        strokeWidth="1.2"
      />
      <line
        x1="190"
        y1="148"
        x2="190"
        y2="188"
        stroke={lit(3) ? '#D4B475' : 'rgba(246,243,236,0.16)'}
        strokeWidth="1.2"
      />

      {/* Opaque Center Zoom Hub (cleanly masks background curves) */}
      <circle
        cx="190"
        cy="115"
        r="34"
        fill="#0E251F"
        stroke="rgba(212,180,117,0.6)"
        strokeWidth="1.15"
      />
      <text
        x="190"
        y="111"
        textAnchor="middle"
        fill="#D4B475"
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.14em"
      >
        4 NÍVEIS
      </text>
      <text
        x="190"
        y="125"
        textAnchor="middle"
        fill="#F6F3EC"
        fontSize="10.5"
        fontFamily="Newsreader, Georgia, serif"
        fontStyle="italic"
      >
        Macro → Detalhe
      </text>

      {/* Node: Apex BCE */}
      <g opacity={lit(0) ? 1 : 0.4}>
        <circle cx="190" cy="34" r="10" fill="#102B24" stroke="#D4B475" strokeWidth="1.1" />
        <circle cx="190" cy="34" r="2.8" fill="#D4B475" />
        <text
          x="190"
          y="16"
          textAnchor="middle"
          fill="#D4B475"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.14em"
        >
          BCE · TAXAS
        </text>
      </g>

      {/* Node: Left Banca & Pagamentos */}
      <g opacity={lit(1) ? 1 : 0.4}>
        <circle
          cx="68"
          cy="115"
          r="10"
          fill="#102B24"
          stroke="rgba(246,243,236,0.45)"
          strokeWidth="1.1"
        />
        <circle cx="68" cy="115" r="2.8" fill="#F6F3EC" />
        <text
          x="68"
          y="139"
          textAnchor="middle"
          fill="rgba(246,243,236,0.75)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.1em"
        >
          BANCA · SEPA
        </text>
      </g>

      {/* Node: Right Mercados */}
      <g opacity={lit(2) ? 1 : 0.4}>
        <circle
          cx="312"
          cy="115"
          r="10"
          fill="#102B24"
          stroke="rgba(246,243,236,0.45)"
          strokeWidth="1.1"
        />
        <circle cx="312" cy="115" r="2.8" fill="#F6F3EC" />
        <text
          x="312"
          y="139"
          textAnchor="middle"
          fill="rgba(246,243,236,0.75)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.1em"
        >
          MERCADOS · T+1
        </text>
      </g>

      {/* Node: Bottom Basileia / Risco */}
      <g opacity={lit(3) ? 1 : 0.4}>
        <circle
          cx="190"
          cy="196"
          r="10"
          fill="#102B24"
          stroke="rgba(212,180,117,0.6)"
          strokeWidth="1.1"
        />
        <circle cx="190" cy="196" r="2.8" fill="#D4B475" />
        <text
          x="190"
          y="220"
          textAnchor="middle"
          fill="rgba(212,180,117,0.9)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          CET1 · BASILEIA · DORA
        </text>
      </g>
    </svg>
  );
};
