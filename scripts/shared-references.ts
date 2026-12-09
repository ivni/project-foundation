import { SKILL_IDS } from "../packages/cli/src/skills.ts";

/**
 * A skill payload must stay self-contained, because a user can install one skill without the
 * others. Shared normative text therefore ships as a copy inside every payload that needs it, and
 * this registry keeps the copies generated from one canonical source so the meaning has a single
 * editable home. Run `bun run sync:shared` after editing a source; `verify:skills` fails on drift.
 */
export interface SharedReference {
  source: string;
  copies: string[];
}

/** Inline contracts keep standalone installations usable without cross-package reads. */
export interface SharedBlock {
  source: string;
  marker: string;
  copies: string[];
}

export function sharedBlockMarkers(marker: string): { open: string; close: string } {
  return { open: `<!-- shared:${marker} -->`, close: `<!-- /shared:${marker} -->` };
}

const REVIEW_LOOP_SKILLS = [
  "packages/run-claude-review-loop/SKILL.md",
  "packages/run-codex-review-loop/SKILL.md",
  "packages/run-qwen-review-loop/SKILL.md",
];

const REVIEWER_CONTRACTS = [
  "packages/run-claude-review-loop/references/reviewer-contract.md",
  "packages/run-codex-review-loop/references/reviewer-contract.md",
  "packages/run-qwen-review-loop/references/reviewer-contract.md",
];

/**
 * Groups of files whose text outside shared blocks and host regions must be identical within the group.
 * The reviewer contracts form their own group: a rule appended after the last generated block, or beside
 * the host-specific bullet, changes no block and would otherwise pass verification.
 */
export const RESIDUE_IDENTICAL_GROUPS: readonly (readonly string[])[] = [
  REVIEW_LOOP_SKILLS,
  REVIEWER_CONTRACTS,
];

/**
 * Host regions each residue group may carry. A region absent from this list fails verification, so a new
 * host boundary is a registry edit rather than a marker anyone can add — and the list documents exactly
 * which text is allowed to differ by host.
 */
export const HOST_REGIONS: Record<string, readonly string[]> = {
  ...Object.fromEntries(REVIEW_LOOP_SKILLS.map((file) => [file, ["intro"]])),
  "packages/run-claude-review-loop/references/reviewer-contract.md": [
    "title",
    "inspection-boundary",
  ],
  "packages/run-codex-review-loop/references/reviewer-contract.md": [
    "title",
    "inspection-boundary",
  ],
  "packages/run-qwen-review-loop/references/reviewer-contract.md": ["title", "inspection-boundary"],
};

/** The review-loop skills, the first residue group; kept for callers that need only those. */
export const RESIDUE_IDENTICAL_SKILLS = REVIEW_LOOP_SKILLS;

export const SHARED_BLOCKS: SharedBlock[] = [
  {
    source: "shared/working-principles.md",
    marker: "working-principles",
    copies: SKILL_IDS.map((id) => `packages/${id}/SKILL.md`),
  },
  {
    source: "shared/delivery.md",
    marker: "delivery",
    copies: [
      "run-feature",
      "run-feature-stage",
      "run-feature-direct",
      "run-feature-models",
      "run-phase",
      "run-subphase",
      "run-phase-direct",
      "run-phase-models",
    ].map((id) => `packages/${id}/SKILL.md`),
  },
  { source: "shared/review-loop.md", marker: "review-loop", copies: REVIEW_LOOP_SKILLS },
  {
    source: "shared/reviewer-contract-intro.md",
    marker: "reviewer-contract-intro",
    copies: REVIEWER_CONTRACTS,
  },
  {
    source: "shared/reviewer-contract-body.md",
    marker: "reviewer-contract-body",
    copies: REVIEWER_CONTRACTS,
  },
];

export const SHARED_REFERENCES: SharedReference[] = [
  {
    source: "shared/fix-rounds.md",
    copies: [
      "packages/run-claude-review-loop/references/fix-rounds.md",
      "packages/run-codex-review-loop/references/fix-rounds.md",
      "packages/run-qwen-review-loop/references/fix-rounds.md",
      "packages/run-feature/references/fix-rounds.md",
      "packages/run-feature-direct/references/fix-rounds.md",
      "packages/run-feature-models/references/fix-rounds.md",
      "packages/run-feature-stage/references/fix-rounds.md",
      "packages/run-phase/references/fix-rounds.md",
      "packages/run-phase-direct/references/fix-rounds.md",
      "packages/run-phase-models/references/fix-rounds.md",
      "packages/run-subphase/references/fix-rounds.md",
    ],
  },
  {
    source: "shared/model-routing.ts",
    copies: [
      "packages/run-feature-models/scripts/model-routing.ts",
      "packages/run-phase-models/scripts/model-routing.ts",
    ],
  },
  {
    source: "shared/model-workflow.md",
    copies: [
      "packages/run-feature-models/references/model-workflow.md",
      "packages/run-phase-models/references/model-workflow.md",
    ],
  },
  {
    source: "shared/ui-verification.md",
    copies: [
      "packages/run-feature-direct/references/ui-verification.md",
      "packages/run-phase-direct/references/ui-verification.md",
      "packages/project-foundation/references/ui-verification.md",
      "packages/run-discovery-interview/references/ui-verification.md",
      "packages/plan-feature/references/ui-verification.md",
      "packages/run-feature-stage/references/ui-verification.md",
      "packages/run-feature/references/ui-verification.md",
      "packages/run-feature-models/references/ui-verification.md",
      "packages/run-subphase/references/ui-verification.md",
      "packages/run-phase/references/ui-verification.md",
      "packages/run-phase-models/references/ui-verification.md",
    ],
  },
  {
    source: "shared/checkout-lease.md",
    copies: [
      "packages/run-feature/references/checkout-lease.md",
      "packages/run-feature-models/references/checkout-lease.md",
      "packages/run-phase/references/checkout-lease.md",
      "packages/run-phase-models/references/checkout-lease.md",
      "packages/run-feature-direct/references/checkout-lease.md",
      "packages/run-phase-direct/references/checkout-lease.md",
    ],
  },
  {
    source: "shared/checkout-lease.ts",
    copies: [
      "packages/run-feature/scripts/checkout-lease.ts",
      "packages/run-feature-models/scripts/checkout-lease.ts",
      "packages/run-phase/scripts/checkout-lease.ts",
      "packages/run-phase-models/scripts/checkout-lease.ts",
      "packages/run-feature-direct/scripts/checkout-lease.ts",
      "packages/run-phase-direct/scripts/checkout-lease.ts",
    ],
  },
  {
    source: "shared/issue-publication.md",
    copies: [
      "packages/plan-feature/references/issue-publication.md",
      "packages/run-feature-stage/references/issue-publication.md",
      "packages/run-feature/references/issue-publication.md",
      "packages/run-feature-models/references/issue-publication.md",
    ],
  },
  {
    source: "shared/feature-workflow.md",
    copies: [
      "packages/run-feature-direct/references/feature-workflow.md",
      "packages/plan-feature/references/feature-workflow.md",
      "packages/run-feature-stage/references/feature-workflow.md",
      "packages/run-feature/references/feature-workflow.md",
      "packages/run-feature-models/references/feature-workflow.md",
    ],
  },
  {
    source: "shared/tree-snapshot.ts",
    copies: [
      "packages/run-codex-review-loop/scripts/tree-snapshot.ts",
      "packages/run-claude-review-loop/scripts/tree-snapshot.ts",
      "packages/run-qwen-review-loop/scripts/tree-snapshot.ts",
      "packages/run-feature/scripts/tree-snapshot.ts",
    ],
  },
  {
    source: "shared/decision-routing.md",
    copies: [
      "packages/find-blind-spots/references/decision-routing.md",
      "packages/run-discovery-interview/references/decision-routing.md",
      "packages/project-foundation/references/decision-routing.md",
    ],
  },
  {
    source: "shared/phase-workflow.md",
    copies: [
      "packages/run-phase-direct/references/phase-workflow.md",
      "packages/run-phase/references/phase-workflow.md",
      "packages/run-phase-models/references/phase-workflow.md",
      "packages/run-subphase/references/phase-workflow.md",
    ],
  },
  {
    source: "shared/subphase-contract.md",
    copies: [
      "packages/project-foundation/references/subphase-contract.md",
      "packages/run-subphase/references/subphase-contract.md",
      "packages/run-phase/references/subphase-contract.md",
      "packages/run-phase-models/references/subphase-contract.md",
    ],
  },
];
