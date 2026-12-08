import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of capacity reservation. */
export const ReservationTypeAmazonElasticComputeCloudOperationsApi = {
  CapacityBlock: "capacity-block",
  Odcr: "odcr",
} as const;
export type ReservationTypeAmazonElasticComputeCloudOperationsApi =
  | (typeof ReservationTypeAmazonElasticComputeCloudOperationsApi)[keyof typeof ReservationTypeAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const reservationTypeAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<ReservationTypeAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<ReservationTypeAmazonElasticComputeCloudOperationsApi>(
    ReservationTypeAmazonElasticComputeCloudOperationsApi,
  );
