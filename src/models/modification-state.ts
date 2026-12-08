import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current modification state of the appliance. */
export const ModificationState = {
  Modifying: "modifying",
  Completed: "completed",
  Failed: "failed",
} as const;
export type ModificationState = (typeof ModificationState)[keyof typeof ModificationState] | (string & {});

export const modificationStateSchema: EnumSchema<ModificationState> =
  s.enumOf<ModificationState>(ModificationState);
