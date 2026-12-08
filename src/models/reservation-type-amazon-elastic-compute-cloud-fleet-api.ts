import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReservationTypeAmazonElasticComputeCloudFleetApi = {
  OnDemandCapacityReservation: "on-demand-capacity-reservation",
  CapacityBlock: "capacity-block",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
} as const;
export type ReservationTypeAmazonElasticComputeCloudFleetApi =
  | (typeof ReservationTypeAmazonElasticComputeCloudFleetApi)[keyof typeof ReservationTypeAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const reservationTypeAmazonElasticComputeCloudFleetApiSchema: EnumSchema<ReservationTypeAmazonElasticComputeCloudFleetApi> =
  s.enumOf<ReservationTypeAmazonElasticComputeCloudFleetApi>(
    ReservationTypeAmazonElasticComputeCloudFleetApi,
  );
