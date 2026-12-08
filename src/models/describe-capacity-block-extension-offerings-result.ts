import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityBlockExtensionOfferingSchema,
  type CapacityBlockExtensionOffering,
} from "./capacity-block-extension-offering.js";

export type DescribeCapacityBlockExtensionOfferingsResult = {
  /** The recommended Capacity Block extension offerings for the dates specified. */
  capacityBlockExtensionOfferings?: CapacityBlockExtensionOffering[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityBlockExtensionOfferingsResultSchema: Schema<DescribeCapacityBlockExtensionOfferingsResult> =
  s.object<DescribeCapacityBlockExtensionOfferingsResult>(
    {
      capacityBlockExtensionOfferings: s.optional(
        s.array(s.lazy(() => capacityBlockExtensionOfferingSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityBlockExtensionOfferings: "CapacityBlockExtensionOfferings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
