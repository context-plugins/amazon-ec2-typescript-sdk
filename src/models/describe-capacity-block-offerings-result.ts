import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityBlockOfferingSchema, type CapacityBlockOffering } from "./capacity-block-offering.js";

export type DescribeCapacityBlockOfferingsResult = {
  /** The recommended Capacity Block offering for the dates specified. */
  capacityBlockOfferings?: CapacityBlockOffering[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityBlockOfferingsResultSchema: Schema<DescribeCapacityBlockOfferingsResult> =
  s.object<DescribeCapacityBlockOfferingsResult>(
    {
      capacityBlockOfferings: s.optional(s.array(s.lazy(() => capacityBlockOfferingSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityBlockOfferings: "CapacityBlockOfferings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
