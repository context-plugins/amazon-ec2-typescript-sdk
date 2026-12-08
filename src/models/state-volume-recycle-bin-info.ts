import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the volume. */
export const StateVolumeRecycleBinInfo = {
  Creating: "creating",
  Available: "available",
  InUse: "in-use",
  Deleting: "deleting",
  Deleted: "deleted",
  Error: "error",
} as const;
export type StateVolumeRecycleBinInfo =
  | (typeof StateVolumeRecycleBinInfo)[keyof typeof StateVolumeRecycleBinInfo]
  | (string & {});

export const stateVolumeRecycleBinInfoSchema: EnumSchema<StateVolumeRecycleBinInfo> =
  s.enumOf<StateVolumeRecycleBinInfo>(StateVolumeRecycleBinInfo);
