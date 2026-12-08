import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Capacity Manager. */
export const CapacityManagerStatusGetCapacityManagerAttributesResult = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type CapacityManagerStatusGetCapacityManagerAttributesResult =
  | (typeof CapacityManagerStatusGetCapacityManagerAttributesResult)[keyof typeof CapacityManagerStatusGetCapacityManagerAttributesResult]
  | (string & {});

export const capacityManagerStatusGetCapacityManagerAttributesResultSchema: EnumSchema<CapacityManagerStatusGetCapacityManagerAttributesResult> =
  s.enumOf<CapacityManagerStatusGetCapacityManagerAttributesResult>(
    CapacityManagerStatusGetCapacityManagerAttributesResult,
  );
