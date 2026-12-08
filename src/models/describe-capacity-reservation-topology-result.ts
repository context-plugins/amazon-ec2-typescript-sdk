import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationTopologySchema,
  type CapacityReservationTopology,
} from "./capacity-reservation-topology.js";

export type DescribeCapacityReservationTopologyResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the topology of each Capacity Reservation. */
  capacityReservations?: CapacityReservationTopology[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCapacityReservationTopologyResultSchema: Schema<DescribeCapacityReservationTopologyResult> =
  s.object<DescribeCapacityReservationTopologyResult>(
    {
      nextToken: s.optional(s.string()),
      capacityReservations: s.optional(s.array(s.lazy(() => capacityReservationTopologySchema))),
      _keysMap: {
        nextToken: "NextToken",
        capacityReservations: "CapacityReservations",
      },
    },
    { additionalProperties: s.json() },
  );
