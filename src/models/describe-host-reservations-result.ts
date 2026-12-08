import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hostReservationSchema, type HostReservation } from "./host-reservation.js";

export type DescribeHostReservationsResult = {
  /** Details about the reservation's configuration. */
  hostReservationSet?: HostReservation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHostReservationsResultSchema: Schema<DescribeHostReservationsResult> =
  s.object<DescribeHostReservationsResult>(
    {
      hostReservationSet: s.optional(s.array(s.lazy(() => hostReservationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        hostReservationSet: "HostReservationSet",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
