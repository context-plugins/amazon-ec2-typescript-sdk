import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerStatusUpdateCapacityManagerOrganizationsAccessResultSchema,
  type CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult,
} from "./capacity-manager-status-update-capacity-manager-organizations-access-result.js";

export type UpdateCapacityManagerOrganizationsAccessResult = {
  /** The current status of Capacity Manager after the update operation. */
  capacityManagerStatus?: CapacityManagerStatusUpdateCapacityManagerOrganizationsAccessResult;
  /**
   * The updated Organizations access setting indicating whether cross-account data aggregation is
   * enabled.
   */
  organizationsAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityManagerOrganizationsAccessResultSchema: Schema<UpdateCapacityManagerOrganizationsAccessResult> =
  s.object<UpdateCapacityManagerOrganizationsAccessResult>(
    {
      capacityManagerStatus: s.optional(
        s.lazy(() => capacityManagerStatusUpdateCapacityManagerOrganizationsAccessResultSchema),
      ),
      organizationsAccess: s.optional(s.boolean()),
      _keysMap: {
        capacityManagerStatus: "CapacityManagerStatus",
        organizationsAccess: "OrganizationsAccess",
      },
    },
    { additionalProperties: s.json() },
  );
