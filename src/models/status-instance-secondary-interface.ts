import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the secondary interface. */
export const StatusInstanceSecondaryInterface = {
  Available: "available",
  InUse: "in-use",
} as const;
export type StatusInstanceSecondaryInterface =
  | (typeof StatusInstanceSecondaryInterface)[keyof typeof StatusInstanceSecondaryInterface]
  | (string & {});

export const statusInstanceSecondaryInterfaceSchema: EnumSchema<StatusInstanceSecondaryInterface> =
  s.enumOf<StatusInstanceSecondaryInterface>(StatusInstanceSecondaryInterface);
