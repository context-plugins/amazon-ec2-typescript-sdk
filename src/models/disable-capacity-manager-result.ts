import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityManagerStatusSchema, type CapacityManagerStatus } from "./capacity-manager-status.js";

export type DisableCapacityManagerResult = {
  /** The current status of Capacity Manager after the disable operation. */
  capacityManagerStatus?: CapacityManagerStatus;
  /**
   * Indicates whether Organizations access is enabled. This will be false after disabling Capacity
   * Manager.
   */
  organizationsAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableCapacityManagerResultSchema: Schema<DisableCapacityManagerResult> =
  s.object<DisableCapacityManagerResult>(
    {
      capacityManagerStatus: s.optional(s.lazy(() => capacityManagerStatusSchema)),
      organizationsAccess: s.optional(s.boolean()),
      _keysMap: {
        capacityManagerStatus: "CapacityManagerStatus",
        organizationsAccess: "OrganizationsAccess",
      },
    },
    { additionalProperties: s.json() },
  );
