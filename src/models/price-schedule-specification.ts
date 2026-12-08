import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeAmazonElasticComputeCloudReservedInstancesListingApiSchema,
  type CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi,
} from "./currency-code-amazon-elastic-compute-cloud-reserved-instances-listing-api.js";

export type PriceScheduleSpecification = {
  /**
   * The number of months remaining in the reservation. For example, 2 is the second to the last
   * month before the capacity reservation expires.
   */
  term?: number;
  /** The fixed price for the term. */
  price?: number;
  /**
   * The currency for transacting the Reserved Instance resale. At this time, the only supported
   * currency is USD.
   */
  currencyCode?: CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceScheduleSpecificationSchema: Schema<PriceScheduleSpecification> =
  s.object<PriceScheduleSpecification>(
    {
      term: s.optional(s.int()),
      price: s.optional(s.float64()),
      currencyCode: s.optional(
        s.lazy(() => currencyCodeAmazonElasticComputeCloudReservedInstancesListingApiSchema),
      ),
      _keysMap: {
        term: "Term",
        price: "Price",
        currencyCode: "CurrencyCode",
      },
    },
    { additionalProperties: s.json() },
  );
