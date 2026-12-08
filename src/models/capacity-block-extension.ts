import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityBlockExtensionStatusSchema,
  type CapacityBlockExtensionStatus,
} from "./capacity-block-extension-status.js";

export type CapacityBlockExtension = {
  /** The reservation ID of the Capacity Block extension. */
  capacityReservationId?: string;
  /** The instance type of the Capacity Block extension. */
  instanceType?: string;
  /** The number of instances in the Capacity Block extension. */
  instanceCount?: number;
  /** The Availability Zone of the Capacity Block extension. */
  availabilityZone?: string;
  /** The Availability Zone ID of the Capacity Block extension. */
  availabilityZoneId?: string;
  /** The ID of the Capacity Block extension offering. */
  capacityBlockExtensionOfferingId?: string;
  /** The duration of the Capacity Block extension in hours. */
  capacityBlockExtensionDurationHours?: number;
  /**
   * The status of the Capacity Block extension. A Capacity Block extension can have one of the
   * following statuses: payment-pending - The Capacity Block extension payment is processing. If
   * your payment can't be processed within 12 hours, the Capacity Block extension is failed.
   * payment-failed - Payment for the Capacity Block extension request was not successful.
   * payment-succeeded - Payment for the Capacity Block extension request was successful. You
   * receive an invoice that reflects the one-time upfront payment. In the invoice, you can
   * associate the paid amount with the Capacity Block reservation ID.
   */
  capacityBlockExtensionStatus?: CapacityBlockExtensionStatus;
  /** The date when the Capacity Block extension was purchased. */
  capacityBlockExtensionPurchaseDate?: Date;
  /** The start date of the Capacity Block extension. */
  capacityBlockExtensionStartDate?: Date;
  /** The end date of the Capacity Block extension. */
  capacityBlockExtensionEndDate?: Date;
  /** The total price to be paid up front. */
  upfrontFee?: string;
  /** The currency of the payment for the Capacity Block extension. */
  currencyCode?: string;
  /** The type of zone where the Capacity Block extension is located. */
  zoneType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityBlockExtensionSchema: Schema<CapacityBlockExtension> = s.object<CapacityBlockExtension>(
  {
    capacityReservationId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    capacityBlockExtensionOfferingId: s.optional(s.string()),
    capacityBlockExtensionDurationHours: s.optional(s.int()),
    capacityBlockExtensionStatus: s.optional(s.lazy(() => capacityBlockExtensionStatusSchema)),
    capacityBlockExtensionPurchaseDate: s.optional(s.dateTime()),
    capacityBlockExtensionStartDate: s.optional(s.dateTime()),
    capacityBlockExtensionEndDate: s.optional(s.dateTime()),
    upfrontFee: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    zoneType: s.optional(s.string()),
    _keysMap: {
      capacityReservationId: "CapacityReservationId",
      instanceType: "InstanceType",
      instanceCount: "InstanceCount",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      capacityBlockExtensionOfferingId: "CapacityBlockExtensionOfferingId",
      capacityBlockExtensionDurationHours: "CapacityBlockExtensionDurationHours",
      capacityBlockExtensionStatus: "CapacityBlockExtensionStatus",
      capacityBlockExtensionPurchaseDate: "CapacityBlockExtensionPurchaseDate",
      capacityBlockExtensionStartDate: "CapacityBlockExtensionStartDate",
      capacityBlockExtensionEndDate: "CapacityBlockExtensionEndDate",
      upfrontFee: "UpfrontFee",
      currencyCode: "CurrencyCode",
      zoneType: "ZoneType",
    },
  },
  { additionalProperties: s.json() },
);
