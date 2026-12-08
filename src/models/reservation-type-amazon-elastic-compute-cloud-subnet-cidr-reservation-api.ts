import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of reservation. The reservation type determines how the reserved IP addresses are
 * assigned to resources. prefix - Amazon Web Services assigns the reserved IP addresses to network
 * interfaces. explicit - You assign the reserved IP addresses to network interfaces.
 */
export const ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi = {
  Prefix: "prefix",
  Explicit: "explicit",
} as const;
export type ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi =
  | (typeof ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi)[keyof typeof ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi]
  | (string & {});

export const reservationTypeAmazonElasticComputeCloudSubnetCidrReservationApiSchema: EnumSchema<ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi> =
  s.enumOf<ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi>(
    ReservationTypeAmazonElasticComputeCloudSubnetCidrReservationApi,
  );
