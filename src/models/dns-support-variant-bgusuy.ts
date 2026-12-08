import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Enable or disable DNS support. The default is enable. */
export const DnsSupportVariantBgusuy = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type DnsSupportVariantBgusuy =
  | (typeof DnsSupportVariantBgusuy)[keyof typeof DnsSupportVariantBgusuy]
  | (string & {});

export const dnsSupportVariantBgusuySchema: EnumSchema<DnsSupportVariantBgusuy> =
  s.enumOf<DnsSupportVariantBgusuy>(DnsSupportVariantBgusuy);
