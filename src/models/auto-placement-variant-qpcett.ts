import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify whether to enable or disable auto-placement. */
export const AutoPlacementVariantQpcett = {
  On: "on",
  Off: "off",
} as const;
export type AutoPlacementVariantQpcett =
  | (typeof AutoPlacementVariantQpcett)[keyof typeof AutoPlacementVariantQpcett]
  | (string & {});

export const autoPlacementVariantQpcettSchema: EnumSchema<AutoPlacementVariantQpcett> =
  s.enumOf<AutoPlacementVariantQpcett>(AutoPlacementVariantQpcett);
