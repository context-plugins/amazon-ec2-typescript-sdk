import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the Capacity Reservation Fleet. Tenancies include: default - The Capacity
 * Reservation Fleet is created on hardware that is shared with other Amazon Web Services accounts.
 * dedicated - The Capacity Reservation Fleet is created on single-tenant hardware that is dedicated
 * to a single Amazon Web Services account.
 */
export const TenancyAmazonElasticComputeCloudCapacityReservationFleetApi = {
  Default: "default",
} as const;
export type TenancyAmazonElasticComputeCloudCapacityReservationFleetApi =
  | (typeof TenancyAmazonElasticComputeCloudCapacityReservationFleetApi)[keyof typeof TenancyAmazonElasticComputeCloudCapacityReservationFleetApi]
  | (string & {});

export const tenancyAmazonElasticComputeCloudCapacityReservationFleetApiSchema: EnumSchema<TenancyAmazonElasticComputeCloudCapacityReservationFleetApi> =
  s.enumOf<TenancyAmazonElasticComputeCloudCapacityReservationFleetApi>(
    TenancyAmazonElasticComputeCloudCapacityReservationFleetApi,
  );
