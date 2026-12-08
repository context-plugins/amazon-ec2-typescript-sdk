import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventInformation = {
  /** The description of the event. */
  eventDescription?: string;
  /**
   * The event. error events: iamFleetRoleInvalid - The EC2 Fleet or Spot Fleet does not have the
   * required permissions either to launch or terminate an instance.
   * allLaunchSpecsTemporarilyBlacklisted - None of the configurations are valid, and several
   * attempts to launch instances have failed. For more information, see the description of the
   * event. spotInstanceCountLimitExceeded - You've reached the limit on the number of Spot
   * Instances that you can launch. spotFleetRequestConfigurationInvalid - The configuration is not
   * valid. For more information, see the description of the event. fleetRequestChange
   */
  eventSubType?: string;
  /** The ID of the instance. This information is available only for instanceChange events. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventInformationSchema: Schema<EventInformation> = s.object<EventInformation>(
  {
    eventDescription: s.optional(s.string()),
    eventSubType: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    _keysMap: {
      eventDescription: "EventDescription",
      eventSubType: "EventSubType",
      instanceId: "InstanceId",
    },
  },
  { additionalProperties: s.json() },
);
