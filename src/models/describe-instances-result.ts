import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reservationSchema, type Reservation } from "./reservation.js";

export type DescribeInstancesResult = {
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Information about the reservations. */
  reservations?: Reservation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstancesResultSchema: Schema<DescribeInstancesResult> =
  s.object<DescribeInstancesResult>(
    {
      nextToken: s.optional(s.string()),
      reservations: s.optional(s.array(s.lazy(() => reservationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservations: "Reservations",
      },
    },
    { additionalProperties: s.json() },
  );
