import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstanceRecurrenceSchema,
  type ScheduledInstanceRecurrence,
} from "./scheduled-instance-recurrence.js";

export type ScheduledInstanceAvailability = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The number of available instances. */
  availableInstanceCount?: number;
  /** The time period for the first schedule to start. */
  firstSlotStartTime?: Date;
  /** The hourly price for a single instance. */
  hourlyPrice?: string;
  /** The instance type. You can specify one of the C3, C4, M4, or R3 instance types. */
  instanceType?: string;
  /** The maximum term. The only possible value is 365 days. */
  maxTermDurationInDays?: number;
  /** The minimum term. The only possible value is 365 days. */
  minTermDurationInDays?: number;
  /** The network platform. */
  networkPlatform?: string;
  /** The platform (Linux/UNIX or Windows). */
  platform?: string;
  /** The purchase token. This token expires in two hours. */
  purchaseToken?: string;
  recurrence?: ScheduledInstanceRecurrence;
  /** The number of hours in the schedule. */
  slotDurationInHours?: number;
  /** The total number of hours for a single instance for the entire term. */
  totalScheduledInstanceHours?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstanceAvailabilitySchema: Schema<ScheduledInstanceAvailability> =
  s.object<ScheduledInstanceAvailability>(
    {
      availabilityZone: s.optional(s.string()),
      availableInstanceCount: s.optional(s.int()),
      firstSlotStartTime: s.optional(s.dateTime()),
      hourlyPrice: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      maxTermDurationInDays: s.optional(s.int()),
      minTermDurationInDays: s.optional(s.int()),
      networkPlatform: s.optional(s.string()),
      platform: s.optional(s.string()),
      purchaseToken: s.optional(s.string()),
      recurrence: s.optional(s.lazy(() => scheduledInstanceRecurrenceSchema)),
      slotDurationInHours: s.optional(s.int()),
      totalScheduledInstanceHours: s.optional(s.int()),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        availableInstanceCount: "AvailableInstanceCount",
        firstSlotStartTime: "FirstSlotStartTime",
        hourlyPrice: "HourlyPrice",
        instanceType: "InstanceType",
        maxTermDurationInDays: "MaxTermDurationInDays",
        minTermDurationInDays: "MinTermDurationInDays",
        networkPlatform: "NetworkPlatform",
        platform: "Platform",
        purchaseToken: "PurchaseToken",
        recurrence: "Recurrence",
        slotDurationInHours: "SlotDurationInHours",
        totalScheduledInstanceHours: "TotalScheduledInstanceHours",
      },
    },
    { additionalProperties: s.json() },
  );
