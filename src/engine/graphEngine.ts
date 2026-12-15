import dagre from '@dagrejs/dagre';
import type {
  Concept,
  ConceptLevel,
  ConceptRelation,
  Domain,
  DomainId,
  ParadigmType,
  RelationType,
  UseCase,
} from '../types/schema';

const STOP_WORDS = new Set([
  'de',
  'da',
  'do',
  'das',
  'dos',
  'em',
  'no',
  'na',
  'nos',
  'nas',
  'por',
  'para',
  'com',
  'sem',
  'que',
  'uma',
  'uns',
  'umas',
  'the',
  'and',
  'for',
  'vs',
]);

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const RELATION_TYPE_META: Record<
  RelationType,
  { labelPt: string; color: string; dashed?: boolean }
> = {
  contains: { labelPt: 'Contém / Agrupa', color: '#475569' },
  connects_to: { labelPt: 'Liga-se a', color: '#2563EB' },
  secures: { labelPt: 'Protege', color: '#DC2626' },
  runs_on: { labelPt: 'Corre sobre', color: '#7C3AED', dashed: true },
  specializes_into: { labelPt: 'Especializa-se em', color: '#0891B2' },
  implements: { labelPt: 'Implementa', color: '#059669' },
  feeds_into: { labelPt: 'Alimenta / Fluxo', color: '#D97706' },
  governs: { labelPt: 'Governa / Controla', color: '#0F766E', dashed: true },
  protocol_of: { labelPt: 'Protocolo de', color: '#4F46E5' },
  compares_with: { labelPt: 'Compara com', color: '#9333EA', dashed: true },
};

export interface NeighborLink {
  relation: ConceptRelation;
  direction: 'outgoing' | 'incoming';
  otherConcept: Concept;
}

export interface SearchFilters {
  domainId?: DomainId | 'all';
  paradigm?: ParadigmType | 'all';
  level?: ConceptLevel | 'all';
  tag?: string | null;
}

export interface SearchResultItem {
  concept: Concept;
  score: number;
  matchReasons: string[];
}

export interface SearchResultBundle {
  query: string;
  items: SearchResultItem[];
  matchedUseCases: UseCase[];
  suggestedTags: string[];
  /** Seed concept IDs to immediately plot a focused Mind Map */
  seedConceptIds: string[];
}

export class KnowledgeGraphEngine {
  readonly domainsById: Map<DomainId, Domain>;
  readonly conceptsById: Map<string, Concept>;
  readonly relations: ConceptRelation[];
  readonly outgoingMap: Map<string, ConceptRelation[]>;
  readonly incomingMap: Map<string, ConceptRelation[]>;
  readonly tagIndex: Map<string, Set<string>>;
  readonly allTagsSorted: { tag: string; count: number }[];
  readonly integrityErrors: string[];

  constructor(
    domains: Domain[],
    concepts: Concept[],
    relations: ConceptRelation[]
  ) {
    this.domainsById = new Map(domains.map((d) => [d.id, d]));
    this.conceptsById = new Map(concepts.map((c) => [c.id, c]));
    this.outgoingMap = new Map();
    this.incomingMap = new Map();
    this.tagIndex = new Map();
    this.integrityErrors = [];

    const validRelations: ConceptRelation[] = [];

    for (const c of concepts) {
      if (!this.domainsById.has(c.domainId)) {
        this.integrityErrors.push(`Concept "${c.id}" references missing domain "${c.domainId}".`);
      }
      this.outgoingMap.set(c.id, []);
      this.incomingMap.set(c.id, []);

      for (const rawTag of c.tags) {
        const key = normalizeText(rawTag);
        if (!this.tagIndex.has(key)) this.tagIndex.set(key, new Set());
        this.tagIndex.get(key)!.add(c.id);
      }
    }

    const seenPairs = new Set<string>();
    for (const rel of relations) {
      const hasSource = this.conceptsById.has(rel.sourceId);
      const hasTarget = this.conceptsById.has(rel.targetId);
      if (!hasSource || !hasTarget) {
        this.integrityErrors.push(
          `Relation "${rel.id}" has missing endpoint (${rel.sourceId} -> ${rel.targetId}).`
        );
        continue;
      }
      if (rel.sourceId === rel.targetId) {
        this.integrityErrors.push(`Relation "${rel.id}" is a self-loop on ${rel.sourceId}.`);
        continue;
      }
      const dedupeKey = `${rel.sourceId}|${rel.targetId}|${rel.type}`;
      if (seenPairs.has(dedupeKey)) continue;
      seenPairs.add(dedupeKey);

      validRelations.push(rel);
      this.outgoingMap.get(rel.sourceId)!.push(rel);
      this.incomingMap.get(rel.targetId)!.push(rel);
    }

    this.relations = validRelations;

    // Build canonical tag frequency list
    const tagDisplayCounts = new Map<string, { display: string; count: number }>();
    for (const c of concepts) {
      for (const t of c.tags) {
        const norm = normalizeText(t);
        const existing = tagDisplayCounts.get(norm);
        if (existing) {
          existing.count += 1;
        } else {
          tagDisplayCounts.set(norm, { display: t, count: 1 });
        }
      }
    }
    this.allTagsSorted = Array.from(tagDisplayCounts.values())
      .map((v) => ({ tag: v.display, count: v.count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }

  getConcept(id: string): Concept | undefined {
    return this.conceptsById.get(id);
  }

  getDomain(id: DomainId): Domain | undefined {
    return this.domainsById.get(id);
  }

  getNeighbors(conceptId: string): NeighborLink[] {
    const links: NeighborLink[] = [];
    for (const rel of this.outgoingMap.get(conceptId) ?? []) {
      const target = this.conceptsById.get(rel.targetId);
      if (target) links.push({ relation: rel, direction: 'outgoing', otherConcept: target });
    }
    for (const rel of this.incomingMap.get(conceptId) ?? []) {
      const source = this.conceptsById.get(rel.sourceId);
      if (source) links.push({ relation: rel, direction: 'incoming', otherConcept: source });
    }
    return links;
  }

  getConnectionCount(conceptId: string): number {
    return (
      (this.outgoingMap.get(conceptId)?.length ?? 0) +
      (this.incomingMap.get(conceptId)?.length ?? 0)
    );
  }

  /**
   * Returns how many direct neighbor concepts of `conceptId` are NOT yet in `visibleSet`
   */
  getHiddenNeighborCount(conceptId: string, visibleSet: Set<string>): number {
    let count = 0;
    const seen = new Set<string>();
    for (const n of this.getNeighbors(conceptId)) {
      const id = n.otherConcept.id;
      if (!visibleSet.has(id) && !seen.has(id)) {
        seen.add(id);
        count++;
      }
    }
    return count;
  }

  /**
   * Extracts a clean relational subgraph from seed concepts up to `depth` hops,
   * plus all 1-hop neighbors of any manually expanded concepts.
   */
  extractSubgraph(
    seedIds: string[],
    depth: number = 1,
    expandedIds: string[] = [],
    maxNodes: number = 34
  ): { concepts: Concept[]; relations: ConceptRelation[] } {
    const visited = new Set<string>();
    const queue: { id: string; d: number }[] = [];

    for (const id of seedIds) {
      if (this.conceptsById.has(id) && !visited.has(id)) {
        visited.add(id);
        queue.push({ id, d: 0 });
      }
    }

    while (queue.length > 0 && visited.size < maxNodes) {
      const curr = queue.shift()!;
      if (curr.d >= depth) continue;
      for (const n of this.getNeighbors(curr.id)) {
        const nid = n.otherConcept.id;
        if (!visited.has(nid) && visited.size < maxNodes) {
          visited.add(nid);
          queue.push({ id: nid, d: curr.d + 1 });
        }
      }
    }

    // Add 1-hop neighbors for explicitly expanded nodes (drill-down!)
    for (const expId of expandedIds) {
      if (!this.conceptsById.has(expId)) continue;
      visited.add(expId);
      for (const n of this.getNeighbors(expId)) {
        visited.add(n.otherConcept.id);
      }
    }

    const concepts = Array.from(visited)
      .map((id) => this.conceptsById.get(id)!)
      .filter(Boolean);

    const relations = this.relations.filter(
      (r) => visited.has(r.sourceId) && visited.has(r.targetId)
    );

    return { concepts, relations };
  }

  /**
   * Powerful weighted search across names, aliases, tags, vendors, domains & descriptions.
   */
  search(
    rawQuery: string,
    filters: SearchFilters = {},
    useCases: UseCase[] = []
  ): SearchResultBundle {
    const q = normalizeText(rawQuery);
    const tokens = q
      .split(/\s+/)
      .filter((t) => t.length > 1 && !STOP_WORDS.has(t));

    const results: SearchResultItem[] = [];

    for (const concept of this.conceptsById.values()) {
      if (filters.domainId && filters.domainId !== 'all' && concept.domainId !== filters.domainId) {
        continue;
      }
      if (filters.paradigm && filters.paradigm !== 'all' && concept.paradigm !== filters.paradigm) {
        continue;
      }
      if (filters.level && filters.level !== 'all' && concept.level !== filters.level) {
        continue;
      }
      if (filters.tag) {
        const normFilterTag = normalizeText(filters.tag);
        const hasTag = concept.tags.some((t) => normalizeText(t) === normFilterTag);
        if (!hasTag) continue;
      }

      if (!q) {
        results.push({ concept, score: 10, matchReasons: [] });
        continue;
      }

      let score = 0;
      const reasons = new Set<string>();

      const normName = normalizeText(concept.name);
      const normShort = normalizeText(concept.shortName);
      const normAliases = concept.aliases.map(normalizeText);
      const normTags = concept.tags.map(normalizeText);
      const normDomain = normalizeText(this.domainsById.get(concept.domainId)?.name ?? '');
      const normVendors = concept.vendorMappings.map((v) =>
        normalizeText(`${v.vendorName} ${v.productName}`)
      );
      const normBody = normalizeText(
        `${concept.oneLiner} ${concept.shortDescription} ${concept.whyItExists} ${concept.deepDive}`
      );

      // Exact phrase boosts
      if (normName === q || normShort === q) {
        score += 120;
        reasons.add('Nome exato');
      } else if (normName.includes(q) || normShort.includes(q)) {
        score += 75;
        reasons.add('Nome');
      }

      if (normAliases.some((a) => a === q)) {
        score += 100;
        reasons.add('Sinónimo / Sigla');
      } else if (normAliases.some((a) => a.includes(q))) {
        score += 60;
        reasons.add('Sinónimo / Sigla');
      }

      if (normTags.some((t) => t === q)) {
        score += 85;
        reasons.add('Tag exata');
      } else if (normTags.some((t) => t.includes(q))) {
        score += 55;
        reasons.add('Tag');
      }

      if (normDomain.includes(q)) {
        score += 45;
        reasons.add('Domínio');
      }

      if (normVendors.some((v) => v.includes(q))) {
        score += 70;
        reasons.add('Tecnologia / Vendor');
      }

      if (normBody.includes(q)) {
        score += 25;
        reasons.add('Descrição');
      }

      // Token-level matching for multi-word queries (e.g. "bases dados oracle")
      if (tokens.length > 1) {
        let matchedTokens = 0;
        let tokenScore = 0;
        const tokenReasons = new Set<string>();
        for (const tok of tokens) {
          const hitName = normName.includes(tok) || normShort.includes(tok);
          const hitAlias = normAliases.some((a) => a.includes(tok));
          const hitTag = normTags.some((t) => t.includes(tok));
          const hitVendor = normVendors.some((v) => v.includes(tok));
          const hitDomain = normDomain.includes(tok);
          const hitBody = normBody.includes(tok);

          if (hitName) {
            tokenScore += 24;
            matchedTokens++;
            tokenReasons.add('Nome');
          } else if (hitAlias) {
            tokenScore += 22;
            matchedTokens++;
            tokenReasons.add('Sinónimo');
          } else if (hitTag) {
            tokenScore += 20;
            matchedTokens++;
            tokenReasons.add('Tag');
          } else if (hitVendor) {
            tokenScore += 22;
            matchedTokens++;
            tokenReasons.add('Vendor');
          } else if (hitDomain) {
            tokenScore += 14;
            matchedTokens++;
            tokenReasons.add('Domínio');
          } else if (hitBody) {
            tokenScore += 8;
            matchedTokens++;
            tokenReasons.add('Descrição');
          }
        }
        if (matchedTokens === tokens.length) {
          score += tokenScore + 35;
          tokenReasons.forEach((r) => reasons.add(r));
        }
      }

      if (score > 0) {
        results.push({
          concept,
          score,
          matchReasons: Array.from(reasons),
        });
      }
    }

    results.sort(
      (a, b) =>
        b.score - a.score ||
        this.getConnectionCount(b.concept.id) - this.getConnectionCount(a.concept.id)
    );

    const matchedUseCases = q
      ? useCases.filter((uc) => {
          const blob = normalizeText(
            `${uc.title} ${uc.summary} ${uc.businessContext} ${uc.tags.join(' ')} ${uc.options
              .map((o) => `${o.name} ${o.steps.map((s) => `${s.title} ${s.productName}`).join(' ')}`)
              .join(' ')}`
          );
          return blob.includes(q) || (tokens.length > 0 && tokens.every((t) => blob.includes(t)));
        })
      : useCases;

    const suggestedTags = q
      ? this.allTagsSorted
          .filter((t) => normalizeText(t.tag).includes(q))
          .slice(0, 8)
          .map((t) => t.tag)
      : this.allTagsSorted.slice(0, 10).map((t) => t.tag);

    // Pick top 1-5 highest-scoring matches as seeds for the dynamic Mind Map
    const seedConceptIds = results.slice(0, 5).map((r) => r.concept.id);

    return {
      query: rawQuery,
      items: results,
      matchedUseCases,
      suggestedTags,
      seedConceptIds,
    };
  }
}

export interface LayoutNodeInput {
  id: string;
  width?: number;
  height?: number;
}

export interface LayoutEdgeInput {
  source: string;
  target: string;
}

export function computeDagrePositions(
  nodes: LayoutNodeInput[],
  edges: LayoutEdgeInput[],
  direction: 'LR' | 'TB' = 'LR'
): Map<string, { x: number; y: number }> {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: direction,
    nodesep: direction === 'LR' ? 68 : 78,
    ranksep: direction === 'LR' ? 225 : 138,
    marginx: 44,
    marginy: 44,
  });

  for (const n of nodes) {
    g.setNode(n.id, { width: n.width ?? 232, height: n.height ?? 92 });
  }
  for (const e of edges) {
    g.setEdge(e.source, e.target);
  }

  dagre.layout(g);

  const positions = new Map<string, { x: number; y: number }>();
  for (const n of nodes) {
    const pos = g.node(n.id);
    const w = n.width ?? 232;
    const h = n.height ?? 92;
    positions.set(n.id, {
      x: (pos?.x ?? 0) - w / 2,
      y: (pos?.y ?? 0) - h / 2,
    });
  }
  return positions;
}
