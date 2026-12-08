import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScheduledInstancesPlacement = {
  /** The Availability Zone. */
  availabilityZone?: string;
  /** The name of the placement group. */
  groupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledInstancesPlacementSchema: Schema<ScheduledInstancesPlacement> =
  s.object<ScheduledInstancesPlacement>(
    {
      availabilityZone: s.optional(s.string()),
      groupName: s.optional(s.string()),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
