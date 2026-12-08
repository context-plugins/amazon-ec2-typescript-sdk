import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationFleetSchema,
  type CapacityReservationFleet,
} from "./capacity-reservation-fleet.js";

export type DescribeCapacityReservationFleetsResult = {
  /** Information about the Capacity Reservation Fleets. */
  capacityReservationFleets?: CapacityReservationFleet[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationFleetsResultSchema: Schema<DescribeCapacityReservationFleetsResult> =
  s.object<DescribeCapacityReservationFleetsResult>(
    {
      capacityReservationFleets: s.optional(s.array(s.lazy(() => capacityReservationFleetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityReservationFleets: "CapacityReservationFleets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
