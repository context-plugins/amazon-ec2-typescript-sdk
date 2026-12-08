import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { volumeSchema, type Volume } from "./volume.js";

export type DescribeVolumesResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the volumes. */
  volumes?: Volume[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVolumesResultSchema: Schema<DescribeVolumesResult> = s.object<DescribeVolumesResult>(
  {
    nextToken: s.optional(s.string()),
    volumes: s.optional(s.array(s.lazy(() => volumeSchema))),
    _keysMap: {
      nextToken: "NextToken",
      volumes: "Volumes",
    },
  },
  { additionalProperties: s.json() },
);
