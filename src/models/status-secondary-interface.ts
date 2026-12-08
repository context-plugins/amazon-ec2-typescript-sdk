import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the secondary interface. */
export const StatusSecondaryInterface = {
  Available: "available",
  InUse: "in-use",
} as const;
export type StatusSecondaryInterface =
  | (typeof StatusSecondaryInterface)[keyof typeof StatusSecondaryInterface]
  | (string & {});

export const statusSecondaryInterfaceSchema: EnumSchema<StatusSecondaryInterface> =
  s.enumOf<StatusSecondaryInterface>(StatusSecondaryInterface);
