import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityManagerMonitoredTagKeySchema,
  type CapacityManagerMonitoredTagKey,
} from "./capacity-manager-monitored-tag-key.js";

export type GetCapacityManagerMonitoredTagKeysResult = {
  /**
   * The list of tag keys being monitored by Capacity Manager, including their current status and
   * metadata.
   */
  capacityManagerTagKeys?: CapacityManagerMonitoredTagKey[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityManagerMonitoredTagKeysResultSchema: Schema<GetCapacityManagerMonitoredTagKeysResult> =
  s.object<GetCapacityManagerMonitoredTagKeysResult>(
    {
      capacityManagerTagKeys: s.optional(s.array(s.lazy(() => capacityManagerMonitoredTagKeySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityManagerTagKeys: "CapacityManagerTagKeys",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
