import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityReservationSchema, type CapacityReservation } from "./capacity-reservation.js";

export type DescribeCapacityReservationsResult = {
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Information about the Capacity Reservations. */
  capacityReservations?: CapacityReservation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationsResultSchema: Schema<DescribeCapacityReservationsResult> =
  s.object<DescribeCapacityReservationsResult>(
    {
      nextToken: s.optional(s.string()),
      capacityReservations: s.optional(s.array(s.lazy(() => capacityReservationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        capacityReservations: "CapacityReservations",
      },
    },
    { additionalProperties: s.json() },
  );
