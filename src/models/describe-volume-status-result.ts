import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeStatusItemSchema, type VolumeStatusItem } from "./volume-status-item.js";

export type DescribeVolumeStatusResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the status of the volumes. */
  volumeStatuses?: VolumeStatusItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVolumeStatusResultSchema: Schema<DescribeVolumeStatusResult> =
  s.object<DescribeVolumeStatusResult>(
    {
      nextToken: s.optional(s.string()),
      volumeStatuses: s.optional(s.array(s.lazy(() => volumeStatusItemSchema))),
      _keysMap: {
        nextToken: "NextToken",
        volumeStatuses: "VolumeStatuses",
      },
    },
    { additionalProperties: s.json() },
  );
