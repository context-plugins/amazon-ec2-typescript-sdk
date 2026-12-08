import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tenancyAmazonElasticComputeCloudOperationsApiSchema,
  type TenancyAmazonElasticComputeCloudOperationsApi,
} from "./tenancy-amazon-elastic-compute-cloud-operations-api.js";

export type CapacityBlockExtensionOffering = {
  /** The ID of the Capacity Block extension offering. */
  capacityBlockExtensionOfferingId?: string;
  /** The instance type of the Capacity Block that will be extended. */
  instanceType?: string;
  /** The number of instances in the Capacity Block extension offering. */
  instanceCount?: number;
  /** The Availability Zone of the Capacity Block that will be extended. */
  availabilityZone?: string;
  /** The Availability Zone ID of the Capacity Block that will be extended. */
  availabilityZoneId?: string;
  /** The start date of the Capacity Block that will be extended. */
  startDate?: Date;
  /**
   * The date and time at which the Capacity Block extension will start. This date is also the same
   * as the end date of the Capacity Block that will be extended.
   */
  capacityBlockExtensionStartDate?: Date;
  /**
   * The date and time at which the Capacity Block extension expires. When a Capacity Block expires,
   * the reserved capacity is released and you can no longer launch instances into it. The Capacity
   * Block's state changes to expired when it reaches its end date
   */
  capacityBlockExtensionEndDate?: Date;
  /** The amount of time of the Capacity Block extension offering in hours. */
  capacityBlockExtensionDurationHours?: number;
  /** The total price of the Capacity Block extension offering, to be paid up front. */
  upfrontFee?: string;
  /** The currency of the payment for the Capacity Block extension offering. */
  currencyCode?: string;
  /**
   * Indicates the tenancy of the Capacity Block extension offering. A Capacity Block can have one
   * of the following tenancy settings: default - The Capacity Block is created on hardware that is
   * shared with other Amazon Web Services accounts. dedicated - The Capacity Block is created on
   * single-tenant hardware that is dedicated to a single Amazon Web Services account.
   */
  tenancy?: TenancyAmazonElasticComputeCloudOperationsApi;
  /** The type of zone where the Capacity Block extension offering is available. */
  zoneType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityBlockExtensionOfferingSchema: Schema<CapacityBlockExtensionOffering> =
  s.object<CapacityBlockExtensionOffering>(
    {
      capacityBlockExtensionOfferingId: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
      availabilityZone: s.optional(s.string()),
      availabilityZoneId: s.optional(s.string()),
      startDate: s.optional(s.dateTime()),
      capacityBlockExtensionStartDate: s.optional(s.dateTime()),
      capacityBlockExtensionEndDate: s.optional(s.dateTime()),
      capacityBlockExtensionDurationHours: s.optional(s.int()),
      upfrontFee: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      tenancy: s.optional(s.lazy(() => tenancyAmazonElasticComputeCloudOperationsApiSchema)),
      zoneType: s.optional(s.string()),
      _keysMap: {
        capacityBlockExtensionOfferingId: "CapacityBlockExtensionOfferingId",
        instanceType: "InstanceType",
        instanceCount: "InstanceCount",
        availabilityZone: "AvailabilityZone",
        availabilityZoneId: "AvailabilityZoneId",
        startDate: "StartDate",
        capacityBlockExtensionStartDate: "CapacityBlockExtensionStartDate",
        capacityBlockExtensionEndDate: "CapacityBlockExtensionEndDate",
        capacityBlockExtensionDurationHours: "CapacityBlockExtensionDurationHours",
        upfrontFee: "UpfrontFee",
        currencyCode: "CurrencyCode",
        tenancy: "Tenancy",
        zoneType: "ZoneType",
      },
    },
    { additionalProperties: s.json() },
  );
