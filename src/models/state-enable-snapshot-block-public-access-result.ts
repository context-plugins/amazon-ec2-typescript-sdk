import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of block public access for snapshots for the account and Region. Returns either
 * block-all-sharing or block-new-sharing if the request succeeds.
 */
export const StateEnableSnapshotBlockPublicAccessResult = {
  BlockAllSharing: "block-all-sharing",
  BlockNewSharing: "block-new-sharing",
  Unblocked: "unblocked",
} as const;
export type StateEnableSnapshotBlockPublicAccessResult =
  | (typeof StateEnableSnapshotBlockPublicAccessResult)[keyof typeof StateEnableSnapshotBlockPublicAccessResult]
  | (string & {});

export const stateEnableSnapshotBlockPublicAccessResultSchema: EnumSchema<StateEnableSnapshotBlockPublicAccessResult> =
  s.enumOf<StateEnableSnapshotBlockPublicAccessResult>(StateEnableSnapshotBlockPublicAccessResult);
