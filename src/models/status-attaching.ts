import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The attachment state. */
export const StatusAttaching = {
  Attaching: "attaching",
  Attached: "attached",
  Detaching: "detaching",
  Detached: "detached",
} as const;
export type StatusAttaching = (typeof StatusAttaching)[keyof typeof StatusAttaching] | (string & {});

export const statusAttachingSchema: EnumSchema<StatusAttaching> = s.enumOf<StatusAttaching>(StatusAttaching);
