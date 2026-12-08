import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostOfferingSchema, type HostOffering } from "./host-offering.js";

export type DescribeHostReservationOfferingsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the offerings. */
  offeringSet?: HostOffering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHostReservationOfferingsResultSchema: Schema<DescribeHostReservationOfferingsResult> =
  s.object<DescribeHostReservationOfferingsResult>(
    {
      nextToken: s.optional(s.string()),
      offeringSet: s.optional(s.array(s.lazy(() => hostOfferingSchema))),
      _keysMap: {
        nextToken: "NextToken",
        offeringSet: "OfferingSet",
      },
    },
    { additionalProperties: s.json() },
  );
