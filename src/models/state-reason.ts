import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StateReason = {
  /** The reason code for the state change. */
  code?: string;
  /**
   * The message for the state change. Server.InsufficientInstanceCapacity: There was insufficient
   * capacity available to satisfy the launch request. Server.InternalError: An internal error
   * caused the instance to terminate during launch. Server.ScheduledStop: The instance was stopped
   * due to a scheduled retirement. Server.SpotInstanceShutdown: The instance was stopped because
   * the number of Spot requests with a maximum price equal to or higher than the Spot price
   * exceeded available capacity or because of an increase in the Spot price.
   * Server.SpotInstanceTermination: The instance was terminated because
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stateReasonSchema: Schema<StateReason> = s.object<StateReason>(
  {
    code: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
