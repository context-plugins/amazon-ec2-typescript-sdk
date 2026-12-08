import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeOfferingSchema, type InstanceTypeOffering } from "./instance-type-offering.js";

export type DescribeInstanceTypeOfferingsResult = {
  /** The instance types offered in the location. */
  instanceTypeOfferings?: InstanceTypeOffering[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceTypeOfferingsResultSchema: Schema<DescribeInstanceTypeOfferingsResult> =
  s.object<DescribeInstanceTypeOfferingsResult>(
    {
      instanceTypeOfferings: s.optional(s.array(s.lazy(() => instanceTypeOfferingSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypeOfferings: "InstanceTypeOfferings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
