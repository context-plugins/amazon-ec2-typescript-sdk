import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeReservedInstancesOfferingSchema,
  type CurrencyCodeReservedInstancesOffering,
} from "./currency-code-reserved-instances-offering.js";
import {
  instanceTenancyVariantUswtzlSchema,
  type InstanceTenancyVariantUswtzl,
} from "./instance-tenancy-variant-uswtzl.js";
import {
  instanceTypeVariantBvkdmlSchema,
  type InstanceTypeVariantBvkdml,
} from "./instance-type-variant-bvkdml.js";
import {
  offeringClassReservedInstancesOfferingSchema,
  type OfferingClassReservedInstancesOffering,
} from "./offering-class-reserved-instances-offering.js";
import {
  offeringTypeVariantLrfedtSchema,
  type OfferingTypeVariantLrfedt,
} from "./offering-type-variant-lrfedt.js";
import { pricingDetailSchema, type PricingDetail } from "./pricing-detail.js";
import {
  productDescriptionVariantTtlxaiSchema,
  type ProductDescriptionVariantTtlxai,
} from "./product-description-variant-ttlxai.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";
import {
  scopeReservedInstancesOfferingSchema,
  type ScopeReservedInstancesOffering,
} from "./scope-reserved-instances-offering.js";

export type ReservedInstancesOffering = {
  /**
   * The currency of the Reserved Instance offering you are purchasing. It's specified using ISO
   * 4217 standard currency codes. At this time, the only supported currency is USD.
   */
  currencyCode?: CurrencyCodeReservedInstancesOffering;
  /** The tenancy of the instance. */
  instanceTenancy?: InstanceTenancyVariantUswtzl;
  /**
   * Indicates whether the offering is available through the Reserved Instance Marketplace (resale)
   * or Amazon Web Services. If it's a Reserved Instance Marketplace offering, this is true.
   */
  marketplace?: boolean;
  /**
   * If convertible it can be exchanged for Reserved Instances of the same or higher monetary value,
   * with different configurations. If standard, it is not possible to perform an exchange.
   */
  offeringClass?: OfferingClassReservedInstancesOffering;
  /** The Reserved Instance offering type. */
  offeringType?: OfferingTypeVariantLrfedt;
  /** The pricing details of the Reserved Instance offering. */
  pricingDetails?: PricingDetail[];
  /** The recurring charge tag assigned to the resource. */
  recurringCharges?: RecurringCharge[];
  /** Whether the Reserved Instance is applied to instances in a Region or an Availability Zone. */
  scope?: ScopeReservedInstancesOffering;
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /**
   * The ID of the Reserved Instance offering. This is the offering ID used in
   * GetReservedInstancesExchangeQuote to confirm that an exchange can be made.
   */
  reservedInstancesOfferingId?: string;
  /** The instance type on which the Reserved Instance can be used. */
  instanceType?: InstanceTypeVariantBvkdml;
  /** The Availability Zone in which the Reserved Instance can be used. */
  availabilityZone?: string;
  /** The duration of the Reserved Instance, in seconds. */
  duration?: number;
  /** The usage price of the Reserved Instance, per hour. */
  usagePrice?: number;
  /** The purchase price of the Reserved Instance. */
  fixedPrice?: number;
  /** The Reserved Instance product platform description. */
  productDescription?: ProductDescriptionVariantTtlxai;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesOfferingSchema: Schema<ReservedInstancesOffering> =
  s.object<ReservedInstancesOffering>(
    {
      currencyCode: s.optional(s.lazy(() => currencyCodeReservedInstancesOfferingSchema)),
      instanceTenancy: s.optional(s.lazy(() => instanceTenancyVariantUswtzlSchema)),
      marketplace: s.optional(s.boolean()),
      offeringClass: s.optional(s.lazy(() => offeringClassReservedInstancesOfferingSchema)),
      offeringType: s.optional(s.lazy(() => offeringTypeVariantLrfedtSchema)),
      pricingDetails: s.optional(s.array(s.lazy(() => pricingDetailSchema))),
      recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
      scope: s.optional(s.lazy(() => scopeReservedInstancesOfferingSchema)),
      availabilityZoneId: s.optional(s.string()),
      reservedInstancesOfferingId: s.optional(s.string()),
      instanceType: s.optional(s.lazy(() => instanceTypeVariantBvkdmlSchema)),
      availabilityZone: s.optional(s.string()),
      duration: s.optional(s.int()),
      usagePrice: s.optional(s.float64()),
      fixedPrice: s.optional(s.float64()),
      productDescription: s.optional(s.lazy(() => productDescriptionVariantTtlxaiSchema)),
      _keysMap: {
        currencyCode: "CurrencyCode",
        instanceTenancy: "InstanceTenancy",
        marketplace: "Marketplace",
        offeringClass: "OfferingClass",
        offeringType: "OfferingType",
        pricingDetails: "PricingDetails",
        recurringCharges: "RecurringCharges",
        scope: "Scope",
        availabilityZoneId: "AvailabilityZoneId",
        reservedInstancesOfferingId: "ReservedInstancesOfferingId",
        instanceType: "InstanceType",
        availabilityZone: "AvailabilityZone",
        duration: "Duration",
        usagePrice: "UsagePrice",
        fixedPrice: "FixedPrice",
        productDescription: "ProductDescription",
      },
    },
    { additionalProperties: s.json() },
  );
