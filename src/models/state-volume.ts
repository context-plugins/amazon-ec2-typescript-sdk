import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The volume state. */
export const StateVolume = {
  Creating: "creating",
  Available: "available",
  InUse: "in-use",
  Deleting: "deleting",
  Deleted: "deleted",
  Error: "error",
} as const;
export type StateVolume = (typeof StateVolume)[keyof typeof StateVolume] | (string & {});

export const stateVolumeSchema: EnumSchema<StateVolume> = s.enumOf<StateVolume>(StateVolume);
