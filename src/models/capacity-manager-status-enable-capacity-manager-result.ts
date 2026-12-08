import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Capacity Manager after the enable operation. */
export const CapacityManagerStatusEnableCapacityManagerResult = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type CapacityManagerStatusEnableCapacityManagerResult =
  | (typeof CapacityManagerStatusEnableCapacityManagerResult)[keyof typeof CapacityManagerStatusEnableCapacityManagerResult]
  | (string & {});

export const capacityManagerStatusEnableCapacityManagerResultSchema: EnumSchema<CapacityManagerStatusEnableCapacityManagerResult> =
  s.enumOf<CapacityManagerStatusEnableCapacityManagerResult>(
    CapacityManagerStatusEnableCapacityManagerResult,
  );
