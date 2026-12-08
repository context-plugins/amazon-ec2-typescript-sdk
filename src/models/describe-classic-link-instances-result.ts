import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classicLinkInstanceSchema, type ClassicLinkInstance } from "./classic-link-instance.js";

export type DescribeClassicLinkInstancesResult = {
  /** Information about one or more linked EC2-Classic instances. */
  instances?: ClassicLinkInstance[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClassicLinkInstancesResultSchema: Schema<DescribeClassicLinkInstancesResult> =
  s.object<DescribeClassicLinkInstancesResult>(
    {
      instances: s.optional(s.array(s.lazy(() => classicLinkInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instances: "Instances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
