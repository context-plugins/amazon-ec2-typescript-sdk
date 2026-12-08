import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledInstanceRecurrenceSchema,
  type ScheduledInstanceRecurrence,
} from "./scheduled-instance-recurrence.js";

export type ScheduledInstance = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The date when the Scheduled Instance was purchased. */
  createDate?: Date;
  /** The hourly price for a single instance. */
  hourlyPrice?: string;
  /** The number of instances. */
  instanceCount?: number;
  /** The instance type. */
  instanceType?: string;
  /** The network platform. */
  networkPlatform?: string;
  /** The time for the next schedule to start. */
  nextSlotStartTime?: Date;
  /** The platform (Linux/UNIX or Windows). */
  platform?: string;
  /** The time that the previous schedule ended or will end. */
  previousSlotEndTime?: Date;
  recurrence?: ScheduledInstanceRecurrence;
  /** The Scheduled Instance ID. */
  scheduledInstanceId?: string;
  /** The number of hours in the schedule. */
  slotDurationInHours?: number;
  /** The end date for the Scheduled Instance. */
  termEndDate?: Date;
  /** The start date for the Scheduled Instance. */
  termStartDate?: Date;
  /** The total number of hours for a single instance for the entire term. */
  totalScheduledInstanceHours?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstanceSchema: Schema<ScheduledInstance> = s.object<ScheduledInstance>(
  {
    availabilityZone: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    hourlyPrice: s.optional(s.string()),
    instanceCount: s.optional(s.int()),
    instanceType: s.optional(s.string()),
    networkPlatform: s.optional(s.string()),
    nextSlotStartTime: s.optional(s.dateTime()),
    platform: s.optional(s.string()),
    previousSlotEndTime: s.optional(s.dateTime()),
    recurrence: s.optional(s.lazy(() => scheduledInstanceRecurrenceSchema)),
    scheduledInstanceId: s.optional(s.string()),
    slotDurationInHours: s.optional(s.int()),
    termEndDate: s.optional(s.dateTime()),
    termStartDate: s.optional(s.dateTime()),
    totalScheduledInstanceHours: s.optional(s.int()),
    _keysMap: {
      availabilityZone: "AvailabilityZone",
      createDate: "CreateDate",
      hourlyPrice: "HourlyPrice",
      instanceCount: "InstanceCount",
      instanceType: "InstanceType",
      networkPlatform: "NetworkPlatform",
      nextSlotStartTime: "NextSlotStartTime",
      platform: "Platform",
      previousSlotEndTime: "PreviousSlotEndTime",
      recurrence: "Recurrence",
      scheduledInstanceId: "ScheduledInstanceId",
      slotDurationInHours: "SlotDurationInHours",
      termEndDate: "TermEndDate",
      termStartDate: "TermStartDate",
      totalScheduledInstanceHours: "TotalScheduledInstanceHours",
    },
  },
  { additionalProperties: s.json() },
);
