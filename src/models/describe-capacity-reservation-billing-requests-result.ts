import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationBillingRequestSchema,
  type CapacityReservationBillingRequest,
} from "./capacity-reservation-billing-request.js";

export type DescribeCapacityReservationBillingRequestsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the request. */
  capacityReservationBillingRequests?: CapacityReservationBillingRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationBillingRequestsResultSchema: Schema<DescribeCapacityReservationBillingRequestsResult> =
  s.object<DescribeCapacityReservationBillingRequestsResult>(
    {
      nextToken: s.optional(s.string()),
      capacityReservationBillingRequests: s.optional(
        s.array(s.lazy(() => capacityReservationBillingRequestSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        capacityReservationBillingRequests: "CapacityReservationBillingRequests",
      },
    },
    { additionalProperties: s.json() },
  );
