import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyCodeReservedInstancesSchema,
  type CurrencyCodeReservedInstances,
} from "./currency-code-reserved-instances.js";
import {
  instanceTenancyVariantUswtzlSchema,
  type InstanceTenancyVariantUswtzl,
} from "./instance-tenancy-variant-uswtzl.js";
import {
  instanceTypeVariantBvkdmlSchema,
  type InstanceTypeVariantBvkdml,
} from "./instance-type-variant-bvkdml.js";
import {
  offeringClassReservedInstancesSchema,
  type OfferingClassReservedInstances,
} from "./offering-class-reserved-instances.js";
import {
  offeringTypeVariantLrfedtSchema,
  type OfferingTypeVariantLrfedt,
} from "./offering-type-variant-lrfedt.js";
import {
  productDescriptionVariantTtlxaiSchema,
  type ProductDescriptionVariantTtlxai,
} from "./product-description-variant-ttlxai.js";
import { recurringChargeSchema, type RecurringCharge } from "./recurring-charge.js";
import { scopeReservedInstancesSchema, type ScopeReservedInstances } from "./scope-reserved-instances.js";
import { stateReservedInstancesSchema, type StateReservedInstances } from "./state-reserved-instances.js";
import { tagSchema, type Tag } from "./tag.js";

export type ReservedInstances = {
  /**
   * The currency of the Reserved Instance. It's specified using ISO 4217 standard currency codes.
   * At this time, the only supported currency is USD.
   */
  currencyCode?: CurrencyCodeReservedInstances;
  /** The tenancy of the instance. */
  instanceTenancy?: InstanceTenancyVariantUswtzl;
  /** The offering class of the Reserved Instance. */
  offeringClass?: OfferingClassReservedInstances;
  /** The Reserved Instance offering type. */
  offeringType?: OfferingTypeVariantLrfedt;
  /** The recurring charge tag assigned to the resource. */
  recurringCharges?: RecurringCharge[];
  /** The scope of the Reserved Instance. */
  scope?: ScopeReservedInstances;
  /** Any tags assigned to the resource. */
  tags?: Tag[];
  /** The ID of the Availability Zone. */
  availabilityZoneId?: string;
  /** The ID of the Reserved Instance. */
  reservedInstancesId?: string;
  /** The instance type on which the Reserved Instance can be used. */
  instanceType?: InstanceTypeVariantBvkdml;
  /** The Availability Zone in which the Reserved Instance can be used. */
  availabilityZone?: string;
  /** The date and time the Reserved Instance started. */
  start?: Date;
  /** The time when the Reserved Instance expires. */
  end?: Date;
  /** The duration of the Reserved Instance, in seconds. */
  duration?: number;
  /** The usage price of the Reserved Instance, per hour. */
  usagePrice?: number;
  /** The purchase price of the Reserved Instance. */
  fixedPrice?: number;
  /** The number of reservations purchased. */
  instanceCount?: number;
  /** The Reserved Instance product platform description. */
  productDescription?: ProductDescriptionVariantTtlxai;
  /** The state of the Reserved Instance purchase. */
  state?: StateReservedInstances;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesSchema: Schema<ReservedInstances> = s.object<ReservedInstances>(
  {
    currencyCode: s.optional(s.lazy(() => currencyCodeReservedInstancesSchema)),
    instanceTenancy: s.optional(s.lazy(() => instanceTenancyVariantUswtzlSchema)),
    offeringClass: s.optional(s.lazy(() => offeringClassReservedInstancesSchema)),
    offeringType: s.optional(s.lazy(() => offeringTypeVariantLrfedtSchema)),
    recurringCharges: s.optional(s.array(s.lazy(() => recurringChargeSchema))),
    scope: s.optional(s.lazy(() => scopeReservedInstancesSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    availabilityZoneId: s.optional(s.string()),
    reservedInstancesId: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeVariantBvkdmlSchema)),
    availabilityZone: s.optional(s.string()),
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
    duration: s.optional(s.int()),
    usagePrice: s.optional(s.float64()),
    fixedPrice: s.optional(s.float64()),
    instanceCount: s.optional(s.int()),
    productDescription: s.optional(s.lazy(() => productDescriptionVariantTtlxaiSchema)),
    state: s.optional(s.lazy(() => stateReservedInstancesSchema)),
    _keysMap: {
      currencyCode: "CurrencyCode",
      instanceTenancy: "InstanceTenancy",
      offeringClass: "OfferingClass",
      offeringType: "OfferingType",
      recurringCharges: "RecurringCharges",
      scope: "Scope",
      tags: "Tags",
      availabilityZoneId: "AvailabilityZoneId",
      reservedInstancesId: "ReservedInstancesId",
      instanceType: "InstanceType",
      availabilityZone: "AvailabilityZone",
      start: "Start",
      end: "End",
      duration: "Duration",
      usagePrice: "UsagePrice",
      fixedPrice: "FixedPrice",
      instanceCount: "InstanceCount",
      productDescription: "ProductDescription",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
