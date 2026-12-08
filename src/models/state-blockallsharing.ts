import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode in which to enable block public access for snapshots for the Region. Specify one of the
 * following values: block-all-sharing - Prevents all public sharing of snapshots in the Region.
 * Users in the account will no longer be able to request new public sharing. Additionally,
 * snapshots that are already publicly shared are treated as private and they are no longer publicly
 * available. block-new-sharing - Prevents only new public sharing of snapshots in the Region. Users
 * in the account will no longer be able to request new public sharing. However, snapshots that are
 * already publicly shared, re
 */
export const StateBlockallsharing = {
  BlockAllSharing: "block-all-sharing",
  BlockNewSharing: "block-new-sharing",
  Unblocked: "unblocked",
} as const;
export type StateBlockallsharing =
  | (typeof StateBlockallsharing)[keyof typeof StateBlockallsharing]
  | (string & {});

export const stateBlockallsharingSchema: EnumSchema<StateBlockallsharing> =
  s.enumOf<StateBlockallsharing>(StateBlockallsharing);
