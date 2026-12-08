import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether auto-placement is on or off. */
export const AutoPlacementHost = {
  On: "on",
  Off: "off",
} as const;
export type AutoPlacementHost = (typeof AutoPlacementHost)[keyof typeof AutoPlacementHost] | (string & {});

export const autoPlacementHostSchema: EnumSchema<AutoPlacementHost> =
  s.enumOf<AutoPlacementHost>(AutoPlacementHost);
