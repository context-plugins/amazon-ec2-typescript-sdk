import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of virtualization of the AMI. */
export const VirtualizationType = {
  Hvm: "hvm",
  Paravirtual: "paravirtual",
} as const;
export type VirtualizationType = (typeof VirtualizationType)[keyof typeof VirtualizationType] | (string & {});

export const virtualizationTypeSchema: EnumSchema<VirtualizationType> =
  s.enumOf<VirtualizationType>(VirtualizationType);
