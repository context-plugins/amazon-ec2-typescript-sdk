import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedVirtualizationType = {
  Hvm: "hvm",
  Paravirtual: "paravirtual",
} as const;
export type SupportedVirtualizationType =
  | (typeof SupportedVirtualizationType)[keyof typeof SupportedVirtualizationType]
  | (string & {});

export const supportedVirtualizationTypeSchema: EnumSchema<SupportedVirtualizationType> =
  s.enumOf<SupportedVirtualizationType>(SupportedVirtualizationType);
