import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeAmazonElasticComputeCloudReservedInstancesListingApiSchema,
  type CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi,
} from "./currency-code-amazon-elastic-compute-cloud-reserved-instances-listing-api.js";

export type PriceSchedule = {
  /**
   * The current price schedule, as determined by the term remaining for the Reserved Instance in
   * the listing. A specific price schedule is always in effect, but only one price schedule can be
   * active at any time. Take, for example, a Reserved Instance listing that has five months
   * remaining in its term. When you specify price schedules for five months and two months, this
   * means that schedule 1, covering the first three months of the remaining term, will be active
   * during months 5, 4, and 3. Then schedule 2, covering the last two months of the term, will be
   * active for months 2 and 1.
   */
  active?: boolean;
  /**
   * The currency for transacting the Reserved Instance resale. At this time, the only supported
   * currency is USD.
   */
  currencyCode?: CurrencyCodeAmazonElasticComputeCloudReservedInstancesListingApi;
  /** The fixed price for the term. */
  price?: number;
  /**
   * The number of months remaining in the reservation. For example, 2 is the second to the last
   * month before the capacity reservation expires.
   */
  term?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceScheduleSchema: Schema<PriceSchedule> = s.object<PriceSchedule>(
  {
    active: s.optional(s.boolean()),
    currencyCode: s.optional(
      s.lazy(() => currencyCodeAmazonElasticComputeCloudReservedInstancesListingApiSchema),
    ),
    price: s.optional(s.float64()),
    term: s.optional(s.int()),
    _keysMap: {
      active: "Active",
      currencyCode: "CurrencyCode",
      price: "Price",
      term: "Term",
    },
  },
  { additionalProperties: s.json() },
);
