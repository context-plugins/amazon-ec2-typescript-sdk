import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerMonitoredTagKeySchema,
  type CapacityManagerMonitoredTagKey,
} from "./capacity-manager-monitored-tag-key.js";

export type UpdateCapacityManagerMonitoredTagKeysResult = {
  /** The list of tag keys affected by the update, including their current status and metadata. */
  capacityManagerTagKeys?: CapacityManagerMonitoredTagKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityManagerMonitoredTagKeysResultSchema: Schema<UpdateCapacityManagerMonitoredTagKeysResult> =
  s.object<UpdateCapacityManagerMonitoredTagKeysResult>(
    {
      capacityManagerTagKeys: s.optional(s.array(s.lazy(() => capacityManagerMonitoredTagKeySchema))),
      _keysMap: {
        capacityManagerTagKeys: "CapacityManagerTagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
