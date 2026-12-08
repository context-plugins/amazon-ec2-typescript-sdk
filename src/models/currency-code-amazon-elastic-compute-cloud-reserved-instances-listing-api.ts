import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The currency for transacting the Reserved Instance resale. At this time, the only supported
 * currency is USD.
 */
export const CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi = {
  Usd: "USD",
} as const;
export type CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi =
  | (typeof CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi)[keyof typeof CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi]
  | (string & {});

export const currencyCodeAmazonElasticComputeCloudReservedInstancesListingApiSchema: EnumSchema<CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi> =
  s.enumOf<CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi>(
    CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi,
  );
