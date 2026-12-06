// Build-time data access for the Catalog of Complexity web app.
// Reads data/classes/*.yaml (relative to app/) and, if present,
// analysis/output/analysis.json. Every consumer of the analysis output
// must be able to run with it absent (Phase 5 may run before analysis
// has ever executed).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

// Locate the repo root by walking up to the first directory that holds
// data/classes. A fixed '../../../' from this file breaks once the bundler
// moves the built chunk to a different depth (it did in Astro 7), so search
// upward from both this module and the working directory (app/ for every
// npm script and the Netlify build).
function findRepoRoot() {
  const starts = [path.dirname(fileURLToPath(import.meta.url)), process.cwd()];
  for (const start of starts) {
    let dir = start;
    while (true) {
      if (fs.existsSync(path.join(dir, 'data', 'classes'))) return dir;
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  console.warn('[catalog] data/classes not found above this module or the working directory');
  return path.resolve(process.cwd(), '..');
}

const REPO_ROOT = findRepoRoot();
const CLASSES_DIR = path.join(REPO_ROOT, 'data', 'classes');
const ANALYSIS_PATH = path.join(REPO_ROOT, 'analysis', 'output', 'analysis.json');

// Canonical category order (per docs/webapp.md / product brief).
// Only categories with at least one entry are ever rendered, but this
// fixes the display order when they are.
export const CATEGORY_ORDER = [
  'astrophysical',
  'geophysical',
  'physical-chemical',
  'socio-economic',
  'infrastructure',
  'cultural-informational',
];

export const CATEGORY_LABELS = {
  astrophysical: 'Astrophysical',
  geophysical: 'Geophysical',
  'physical-chemical': 'Physical-chemical',
  'socio-economic': 'Socio-economic',
  infrastructure: 'Infrastructure',
  'cultural-informational': 'Cultural-informational',
};

// The 15 rubric/hybrid columns from schema/panel-spec.yaml — the panel
// used by the Compare radar chart. Order follows the panel-spec groups.
export const RUBRIC_COLUMNS = [
  'modularity',
  'decentralization',
  'nonlinearity',
  'feedback',
  'openness_dissipation',
  'chaos_sensitivity',
  'criticality',
  'tipping_transitions',
  'memory_hysteresis',
  'information_processing',
  'adaptive_capacity',
  'variation_selection',
  'emergence',
  'self_organization',
  'robustness_resilience',
  'cascade_susceptibility',
].filter((c) => c !== 'variation_selection'); // categorical, not scored 0-4 — excluded from the 15

export const RUBRIC_COLUMN_LABELS = {
  modularity: 'Modularity',
  decentralization: 'Decentralization',
  nonlinearity: 'Nonlinearity',
  feedback: 'Feedback',
  openness_dissipation: 'Openness / dissipation',
  chaos_sensitivity: 'Chaos sensitivity',
  criticality: 'Criticality',
  tipping_transitions: 'Tipping transitions',
  memory_hysteresis: 'Memory / hysteresis',
  information_processing: 'Information processing',
  adaptive_capacity: 'Adaptive capacity',
  emergence: 'Emergence',
  self_organization: 'Self-organization',
  robustness_resilience: 'Robustness / resilience',
  cascade_susceptibility: 'Cascade susceptibility',
};

// All attribute columns in panel-spec order (Group A-F), used to drive
// the evidence-layer table on the system profile page.
export const ALL_COLUMNS = [
  // A
  'spatial_extent',
  'characteristic_timescales',
  'numerosity',
  'instance_population',
  'component_ontology',
  'energy_rate_density',
  // B
  'interaction_topology',
  'interaction_ontology',
  'degree_distribution',
  'modularity',
  'hierarchy_depth',
  'fractal_dimension_spatial',
  'decentralization',
  // C
  'nonlinearity',
  'feedback',
  'openness_dissipation',
  'chaos_sensitivity',
  'criticality',
  'extreme_event_statistics',
  'temporal_correlation',
  'tipping_transitions',
  // D
  'memory_hysteresis',
  'information_processing',
  // E
  'adaptive_capacity',
  'variation_selection',
  // F
  'emergence',
  'self_organization',
  'robustness_resilience',
  'cascade_susceptibility',
];

const COLUMN_GROUPS = {
  spatial_extent: 'A — Identity & scale',
  characteristic_timescales: 'A — Identity & scale',
  numerosity: 'A — Identity & scale',
  instance_population: 'A — Identity & scale',
  component_ontology: 'A — Identity & scale',
  energy_rate_density: 'A — Identity & scale',
  interaction_topology: 'B — Structure',
  interaction_ontology: 'B — Structure',
  degree_distribution: 'B — Structure',
  modularity: 'B — Structure',
  hierarchy_depth: 'B — Structure',
  fractal_dimension_spatial: 'B — Structure',
  decentralization: 'B — Structure',
  nonlinearity: 'C — Dynamics',
  feedback: 'C — Dynamics',
  openness_dissipation: 'C — Dynamics',
  chaos_sensitivity: 'C — Dynamics',
  criticality: 'C — Dynamics',
  extreme_event_statistics: 'C — Dynamics',
  temporal_correlation: 'C — Dynamics',
  tipping_transitions: 'C — Dynamics',
  memory_hysteresis: 'D — Information & memory',
  information_processing: 'D — Information & memory',
  adaptive_capacity: 'E — Adaptation',
  variation_selection: 'E — Adaptation',
  emergence: 'F — Emergence & robustness',
  self_organization: 'F — Emergence & robustness',
  robustness_resilience: 'F — Emergence & robustness',
  cascade_susceptibility: 'F — Emergence & robustness',
};

export function columnGroup(id) {
  return COLUMN_GROUPS[id] || '';
}

export function columnLabel(id) {
  return id
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

// Element-symbol map for the periodic-table view (1-2 letter symbols,
// per app/DESIGN.md "The periodic-table grid"). New entries get a symbol
// on promotion; entries without one fall back to their first letter.
export const SYMBOLS = {
  stars: 'St',
  'tropical-cyclones': 'Tc',
  'planetary-climate': 'Pc',
  'earthquake-fault-systems': 'Eq',
  'river-networks': 'Rv',
  cities: 'Ci',
  'financial-markets': 'Fm',
  'the-internet': 'In',
  'power-grids': 'Pg',
  languages: 'La',
  // reserved for entries not yet drafted, per DESIGN.md:
  'global-economy': 'Ge',
  'weather-systems': 'We',
  'ocean-circulation': 'Oc',
  galaxies: 'Ga',
  'world-wide-web': 'Ww',
};

export function symbolFor(id) {
  return SYMBOLS[id] || id.slice(0, 2).replace(/^(.)/, (c) => c.toUpperCase());
}

// Best-guess category for unresolved relations-queue ids (ids referenced
// by an entry's relations.part_of/contains but with no data/classes/*.yaml
// file yet). Hardcoded per app/DESIGN.md — small, known queue.
const QUEUE_CATEGORY_MAP = {
  galaxies: 'astrophysical',
  'weather-systems': 'geophysical',
  'ocean-circulation': 'geophysical',
  'plate-tectonics': 'geophysical',
  'moist-convection-cells': 'geophysical',
  'photospheric-convection-cells': 'astrophysical', // arguably astrophysical (stellar interior), per DESIGN.md
  'global-economy': 'socio-economic',
  firms: 'socio-economic',
  cultures: 'cultural-informational',
  'energy-systems': 'infrastructure',
  'world-wide-web': 'infrastructure',
  'road-traffic-systems': 'infrastructure',
  'social-networks': 'cultural-informational',
};

/**
 * The unresolved relations expansion queue: ids referenced by some
 * entry's relations.part_of/contains that have no data/classes/*.yaml
 * file of their own yet. Returns [{ id, category }], category inferred
 * from QUEUE_CATEGORY_MAP (falls back to 'cultural-informational' for
 * an id not yet in that map, so nothing is silently dropped).
 */
export function getUnresolvedQueue() {
  const known = new Set(getEntries().map((e) => e.id));
  const queueIds = new Set();
  for (const entry of getEntries()) {
    const refs = [
      ...(entry.relations?.part_of || []),
      ...(entry.relations?.contains || []),
    ];
    for (const id of refs) {
      if (!known.has(id)) queueIds.add(id);
    }
  }
  return [...queueIds].sort().map((id) => ({
    id,
    category: QUEUE_CATEGORY_MAP[id] || 'cultural-informational',
  }));
}

let _entries = null;

/** Load and cache all class entries from data/classes/*.yaml. */
export function getEntries() {
  if (_entries) return _entries;
  if (!fs.existsSync(CLASSES_DIR)) {
    _entries = [];
    return _entries;
  }
  const files = fs
    .readdirSync(CLASSES_DIR)
    .filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'))
    .sort();
  _entries = files.map((f) => {
    const raw = fs.readFileSync(path.join(CLASSES_DIR, f), 'utf8');
    const doc = yaml.load(raw);
    return doc;
  });
  return _entries;
}

/** Map of id -> entry, for relation-link resolution. */
export function getEntryMap() {
  const map = new Map();
  for (const e of getEntries()) map.set(e.id, e);
  return map;
}

export function getEntry(id) {
  return getEntryMap().get(id) || null;
}

/** Entries grouped by category, in CATEGORY_ORDER, non-empty groups only. */
export function getEntriesByCategory() {
  const entries = getEntries();
  const groups = [];
  for (const cat of CATEGORY_ORDER) {
    const inCat = entries.filter((e) => e.category === cat);
    if (inCat.length > 0) {
      groups.push({ category: cat, label: CATEGORY_LABELS[cat] || cat, entries: inCat });
    }
  }
  return groups;
}

let _analysisLoaded = false;
let _analysis = null;

/**
 * Load analysis/output/analysis.json if present. Returns null when the
 * file does not exist (analysis pipeline hasn't been run yet) — every
 * consumer must handle null gracefully.
 */
export function getAnalysis() {
  if (_analysisLoaded) return _analysis;
  _analysisLoaded = true;
  try {
    if (fs.existsSync(ANALYSIS_PATH)) {
      const raw = fs.readFileSync(ANALYSIS_PATH, 'utf8');
      _analysis = JSON.parse(raw);
    } else {
      _analysis = null;
    }
  } catch (err) {
    console.warn(`[catalog] failed to read analysis.json: ${err.message}`);
    _analysis = null;
  }
  return _analysis;
}

/** First sentence of a summary block (best-effort split on '. '). */
export function firstSentence(summary) {
  if (!summary) return '';
  const text = summary.trim().replace(/\s+/g, ' ');
  const match = text.match(/^.*?[.!?](?=\s|$)/);
  return match ? match[0] : text;
}

// Evidence-status color tokens — kept in sync with global.css custom properties.
export const EVIDENCE_STATUS_COLORS = {
  measured: 'var(--evidence-measured)',
  'measured-untested': 'var(--evidence-measured-untested)',
  'measured-disputed': 'var(--evidence-measured-disputed)',
  derived: 'var(--evidence-derived)',
  qualitative: 'var(--evidence-qualitative)',
  unknown: 'var(--evidence-unknown)',
};

export function evidenceColor(status) {
  return EVIDENCE_STATUS_COLORS[status] || EVIDENCE_STATUS_COLORS.unknown;
}

/**
 * Render a value cell for the evidence table: handles the quantitative /
 * rubric-score / categorical / structured shape variance actually found
 * in the YAML (score, value, timescales list, parts list, types list...).
 */
export function formatAttrValue(attr) {
  if (attr == null) return { text: '—', isEmpty: true };
  if (typeof attr.score === 'number') {
    return { text: `${attr.score}/4`, isEmpty: false };
  }
  if (attr.value !== undefined) {
    const unit = attr.unit ? ` ${attr.unit}` : '';
    return { text: `${attr.value}${unit}`, isEmpty: false };
  }
  if (Array.isArray(attr.timescales)) {
    return {
      text: attr.timescales.map((t) => `${t.name}: ${t.value}`).join('; '),
      isEmpty: false,
    };
  }
  if (Array.isArray(attr.parts)) {
    return {
      text: attr.parts.map((p) => p.name).join(', '),
      isEmpty: false,
    };
  }
  if (Array.isArray(attr.types)) {
    return {
      text: `${attr.type_count ?? attr.types.length} types, ${attr.alphabet_closure ?? ''}`.trim(),
      isEmpty: false,
    };
  }
  return { text: '—', isEmpty: true };
}

/** Resolve an entry's sources block for a list of source keys used by an attribute. */
export function resolveSources(entry, sourceKeys) {
  if (!sourceKeys || !entry.sources) return [];
  return sourceKeys
    .map((key) => (entry.sources[key] ? { key, ...entry.sources[key] } : null))
    .filter(Boolean);
}
