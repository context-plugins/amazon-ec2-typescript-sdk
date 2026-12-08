import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of Capacity Manager after the update operation. */
export const CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult = {
  Enabled: "enabled",
  Disabled: "disabled",
} as const;
export type CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult =
  | (typeof CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult)[keyof typeof CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult]
  | (string & {});

export const capacityManagerStatusUpdateCapacityManagerOrganizationsAccessResultSchema: EnumSchema<CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult> =
  s.enumOf<CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult>(
    CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult,
  );
