import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesOfferingSchema,
  type ReservedInstancesOffering,
} from "./reserved-instances-offering.js";

export type DescribeReservedInstancesOfferingsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** A list of Reserved Instances offerings. */
  reservedInstancesOfferings?: ReservedInstancesOffering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReservedInstancesOfferingsResultSchema: Schema<DescribeReservedInstancesOfferingsResult> =
  s.object<DescribeReservedInstancesOfferingsResult>(
    {
      nextToken: s.optional(s.string()),
      reservedInstancesOfferings: s.optional(s.array(s.lazy(() => reservedInstancesOfferingSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservedInstancesOfferings: "ReservedInstancesOfferings",
      },
    },
    { additionalProperties: s.json() },
  );
