import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the Spot Instance request. Spot request status information helps track your Spot
 * Instance requests. For more information, see Spot request status in the Amazon EC2 User Guide.
 */
export const StateSpotInstanceRequest = {
  Open: "open",
  Active: "active",
  Closed: "closed",
  Cancelled: "cancelled",
  Failed: "failed",
  Disabled: "disabled",
} as const;
export type StateSpotInstanceRequest =
  | (typeof StateSpotInstanceRequest)[keyof typeof StateSpotInstanceRequest]
  | (string & {});

export const stateSpotInstanceRequestSchema: EnumSchema<StateSpotInstanceRequest> =
  s.enumOf<StateSpotInstanceRequest>(StateSpotInstanceRequest);
