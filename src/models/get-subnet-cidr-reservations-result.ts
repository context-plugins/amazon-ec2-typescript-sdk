import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetCidrReservationSchema, type SubnetCidrReservation } from "./subnet-cidr-reservation.js";

export type GetSubnetCidrReservationsResult = {
  /** Information about the IPv4 subnet CIDR reservations. */
  subnetIpv4CidrReservations?: SubnetCidrReservation[];
  /** Information about the IPv6 subnet CIDR reservations. */
  subnetIpv6CidrReservations?: SubnetCidrReservation[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSubnetCidrReservationsResultSchema: Schema<GetSubnetCidrReservationsResult> =
  s.object<GetSubnetCidrReservationsResult>(
    {
      subnetIpv4CidrReservations: s.optional(s.array(s.lazy(() => subnetCidrReservationSchema))),
      subnetIpv6CidrReservations: s.optional(s.array(s.lazy(() => subnetCidrReservationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        subnetIpv4CidrReservations: "SubnetIpv4CidrReservations",
        subnetIpv6CidrReservations: "SubnetIpv6CidrReservations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
