import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the monitored tag key. Valid values are activating, activated,
 * deactivating, and suspended.
 */
export const StatusCapacityManagerMonitoredTagKey = {
  Activating: "activating",
  Activated: "activated",
  Deactivating: "deactivating",
  Suspended: "suspended",
} as const;
export type StatusCapacityManagerMonitoredTagKey =
  | (typeof StatusCapacityManagerMonitoredTagKey)[keyof typeof StatusCapacityManagerMonitoredTagKey]
  | (string & {});

export const statusCapacityManagerMonitoredTagKeySchema: EnumSchema<StatusCapacityManagerMonitoredTagKey> =
  s.enumOf<StatusCapacityManagerMonitoredTagKey>(StatusCapacityManagerMonitoredTagKey);
