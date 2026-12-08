import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of block public access for snapshots. Possible values include:
 * block-all-sharing - All public sharing of snapshots is blocked. Users in the account can't
 * request new public sharing. Additionally, snapshots that were already publicly shared are treated
 * as private and are not publicly available. block-new-sharing - Only new public sharing of
 * snapshots is blocked. Users in the account can't request new public sharing. However, snapshots
 * that were already publicly shared, remain publicly available. unblocked - Public sharing is not
 * blocked. Users can publicly share snapshots.
 */
export const StateGetSnapshotBlockPublicAccessStateResult = {
  BlockAllSharing: "block-all-sharing",
  BlockNewSharing: "block-new-sharing",
  Unblocked: "unblocked",
} as const;
export type StateGetSnapshotBlockPublicAccessStateResult =
  | (typeof StateGetSnapshotBlockPublicAccessStateResult)[keyof typeof StateGetSnapshotBlockPublicAccessStateResult]
  | (string & {});

export const stateGetSnapshotBlockPublicAccessStateResultSchema: EnumSchema<StateGetSnapshotBlockPublicAccessStateResult> =
  s.enumOf<StateGetSnapshotBlockPublicAccessStateResult>(StateGetSnapshotBlockPublicAccessStateResult);
