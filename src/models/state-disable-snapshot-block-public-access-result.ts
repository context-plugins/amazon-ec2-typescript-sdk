import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Returns unblocked if the request succeeds. */
export const StateDisableSnapshotBlockPublicAccessResult = {
  BlockAllSharing: "block-all-sharing",
  BlockNewSharing: "block-new-sharing",
  Unblocked: "unblocked",
} as const;
export type StateDisableSnapshotBlockPublicAccessResult =
  | (typeof StateDisableSnapshotBlockPublicAccessResult)[keyof typeof StateDisableSnapshotBlockPublicAccessResult]
  | (string & {});

export const stateDisableSnapshotBlockPublicAccessResultSchema: EnumSchema<StateDisableSnapshotBlockPublicAccessResult> =
  s.enumOf<StateDisableSnapshotBlockPublicAccessResult>(StateDisableSnapshotBlockPublicAccessResult);
