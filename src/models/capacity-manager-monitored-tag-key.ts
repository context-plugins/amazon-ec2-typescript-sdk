import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCapacityManagerMonitoredTagKeySchema,
  type StatusCapacityManagerMonitoredTagKey,
} from "./status-capacity-manager-monitored-tag-key.js";

export type CapacityManagerMonitoredTagKey = {
  /** The tag key being monitored. */
  tagKey?: string;
  /**
   * The current status of the monitored tag key. Valid values are activating, activated,
   * deactivating, and suspended.
   */
  status?: StatusCapacityManagerMonitoredTagKey;
  /** A message providing additional details about the current status of the monitored tag key. */
  statusMessage?: string;
  /**
   * Indicates whether this tag key is provided by Capacity Manager by default, rather than being
   * user-activated.
   */
  capacityManagerProvided?: boolean;
  /**
   * The earliest timestamp from which tag data is available for queries, in UTC ISO 8601 format.
   */
  earliestDatapointTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityManagerMonitoredTagKeySchema: Schema<CapacityManagerMonitoredTagKey> =
  s.object<CapacityManagerMonitoredTagKey>(
    {
      tagKey: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCapacityManagerMonitoredTagKeySchema)),
      statusMessage: s.optional(s.string()),
      capacityManagerProvided: s.optional(s.boolean()),
      earliestDatapointTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        tagKey: "TagKey",
        status: "Status",
        statusMessage: "StatusMessage",
        capacityManagerProvided: "CapacityManagerProvided",
        earliestDatapointTimestamp: "EarliestDatapointTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
