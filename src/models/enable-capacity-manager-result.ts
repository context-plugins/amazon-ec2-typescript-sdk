import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerStatusEnableCapacityManagerResultSchema,
  type CapacityManagerStatusEnableCapacityManagerResult,
} from "./capacity-manager-status-enable-capacity-manager-result.js";

export type EnableCapacityManagerResult = {
  /** The current status of Capacity Manager after the enable operation. */
  capacityManagerStatus?: CapacityManagerStatusEnableCapacityManagerResult;
  /** Indicates whether Organizations access is enabled for cross-account data aggregation. */
  organizationsAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableCapacityManagerResultSchema: Schema<EnableCapacityManagerResult> =
  s.object<EnableCapacityManagerResult>(
    {
      capacityManagerStatus: s.optional(s.lazy(() => capacityManagerStatusEnableCapacityManagerResultSchema)),
      organizationsAccess: s.optional(s.boolean()),
      _keysMap: {
        capacityManagerStatus: "CapacityManagerStatus",
        organizationsAccess: "OrganizationsAccess",
      },
    },
    { additionalProperties: s.json() },
  );
