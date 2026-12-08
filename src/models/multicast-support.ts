import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether multicast is enabled on the transit gateway */
export const MulticastSupport = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type MulticastSupport = (typeof MulticastSupport)[keyof typeof MulticastSupport] | (string & {});

export const multicastSupportSchema: EnumSchema<MulticastSupport> =
  s.enumOf<MulticastSupport>(MulticastSupport);
