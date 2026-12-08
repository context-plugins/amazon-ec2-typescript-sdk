import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenancyCapacityBlockOfferingSchema,
  type TenancyCapacityBlockOffering,
} from "./tenancy-capacity-block-offering.js";

export type CapacityBlockOffering = {
  /** The ID of the Capacity Block offering. */
  capacityBlockOfferingId?: string;
  /** The instance type of the Capacity Block offering. */
  instanceType?: string;
  /** The Availability Zone of the Capacity Block offering. */
  availabilityZone?: string;
  /** The number of instances in the Capacity Block offering. */
  instanceCount?: number;
  /** The start date of the Capacity Block offering. */
  startDate?: Date;
  /** The end date of the Capacity Block offering. */
  endDate?: Date;
  /**
   * The number of hours (in addition to capacityBlockDurationMinutes) for the duration of the
   * Capacity Block reservation. For example, if a Capacity Block starts at 04:55 and ends at 11:30,
   * the hours field would be 6.
   */
  capacityBlockDurationHours?: number;
  /** The total price to be paid up front. */
  upfrontFee?: string;
  /** The currency of the payment for the Capacity Block. */
  currencyCode?: string;
  /** The tenancy of the Capacity Block. */
  tenancy?: TenancyCapacityBlockOffering;
  /** The EC2 UltraServer type of the Capacity Block offering. */
  ultraserverType?: string;
  /** The number of EC2 UltraServers in the offering. */
  ultraserverCount?: number;
  /**
   * The number of minutes (in addition to capacityBlockDurationHours) for the duration of the
   * Capacity Block reservation. For example, if a Capacity Block starts at 08:55 and ends at 11:30,
   * the minutes field would be 35.
   */
  capacityBlockDurationMinutes?: number;
  /** The type of zone where the Capacity Block offering is available. */
  zoneType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityBlockOfferingSchema: Schema<CapacityBlockOffering> = s.object<CapacityBlockOffering>(
  {
    capacityBlockOfferingId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    startDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    capacityBlockDurationHours: s.optional(s.int()),
    upfrontFee: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    tenancy: s.optional(s.lazy(() => tenancyCapacityBlockOfferingSchema)),
    ultraserverType: s.optional(s.string()),
    ultraserverCount: s.optional(s.int()),
    capacityBlockDurationMinutes: s.optional(s.int()),
    zoneType: s.optional(s.string()),
    _keysMap: {
      capacityBlockOfferingId: "CapacityBlockOfferingId",
      instanceType: "InstanceType",
      availabilityZone: "AvailabilityZone",
      instanceCount: "InstanceCount",
      startDate: "StartDate",
      endDate: "EndDate",
      capacityBlockDurationHours: "CapacityBlockDurationHours",
      upfrontFee: "UpfrontFee",
      currencyCode: "CurrencyCode",
      tenancy: "Tenancy",
      ultraserverType: "UltraserverType",
      ultraserverCount: "UltraserverCount",
      capacityBlockDurationMinutes: "CapacityBlockDurationMinutes",
      zoneType: "ZoneType",
    },
  },
  { additionalProperties: s.json() },
);
