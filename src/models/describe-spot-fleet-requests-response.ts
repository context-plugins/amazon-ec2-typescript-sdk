import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotFleetRequestConfigSchema, type SpotFleetRequestConfig } from "./spot-fleet-request-config.js";

export type DescribeSpotFleetRequestsResponse = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the configuration of your Spot Fleet. */
  spotFleetRequestConfigs?: SpotFleetRequestConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpotFleetRequestsResponseSchema: Schema<DescribeSpotFleetRequestsResponse> =
  s.object<DescribeSpotFleetRequestsResponse>(
    {
      nextToken: s.optional(s.string()),
      spotFleetRequestConfigs: s.optional(s.array(s.lazy(() => spotFleetRequestConfigSchema))),
      _keysMap: {
        nextToken: "NextToken",
        spotFleetRequestConfigs: "SpotFleetRequestConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
