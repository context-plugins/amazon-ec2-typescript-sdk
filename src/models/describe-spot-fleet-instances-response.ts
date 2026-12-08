import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activeInstanceSchema, type ActiveInstance } from "./active-instance.js";

export type DescribeSpotFleetInstancesResponse = {
  /** The running instances. This list is refreshed periodically and might be out of date. */
  activeInstances?: ActiveInstance[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** The ID of the Spot Fleet request. */
  spotFleetRequestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotFleetInstancesResponseSchema: Schema<DescribeSpotFleetInstancesResponse> =
  s.object<DescribeSpotFleetInstancesResponse>(
    {
      activeInstances: s.optional(s.array(s.lazy(() => activeInstanceSchema))),
      nextToken: s.optional(s.string()),
      spotFleetRequestId: s.optional(s.string()),
      _keysMap: {
        activeInstances: "ActiveInstances",
        nextToken: "NextToken",
        spotFleetRequestId: "SpotFleetRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
