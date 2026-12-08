import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The snapshot state. */
export const StateSnapshot = {
  Pending: "pending",
  Completed: "completed",
  Error: "error",
  Recoverable: "recoverable",
  Recovering: "recovering",
} as const;
export type StateSnapshot = (typeof StateSnapshot)[keyof typeof StateSnapshot] | (string & {});

export const stateSnapshotSchema: EnumSchema<StateSnapshot> = s.enumOf<StateSnapshot>(StateSnapshot);
