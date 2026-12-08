import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Capacity Manager after the disable operation. */
export const CapacityManagerStatus = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type CapacityManagerStatus =
  | (typeof CapacityManagerStatus)[keyof typeof CapacityManagerStatus]
  | (string & {});

export const capacityManagerStatusSchema: EnumSchema<CapacityManagerStatus> =
  s.enumOf<CapacityManagerStatus>(CapacityManagerStatus);
