import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotInstanceRequestSchema, type SpotInstanceRequest } from "./spot-instance-request.js";

export type DescribeSpotInstanceRequestsResult = {
  /** The Spot Instance requests. */
  spotInstanceRequests?: SpotInstanceRequest[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotInstanceRequestsResultSchema: Schema<DescribeSpotInstanceRequestsResult> =
  s.object<DescribeSpotInstanceRequestsResult>(
    {
      spotInstanceRequests: s.optional(s.array(s.lazy(() => spotInstanceRequestSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        spotInstanceRequests: "SpotInstanceRequests",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
