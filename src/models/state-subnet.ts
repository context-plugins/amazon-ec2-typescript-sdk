import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current state of the subnet. failed: The underlying infrastructure to support the subnet
 * failed to provision as expected. failed-insufficient-capacity: The underlying infrastructure to
 * support the subnet failed to provision due to a shortage of EC2 instance capacity.
 */
export const StateSubnet = {
  Pending: "pending",
  Available: "available",
  Unavailable: "unavailable",
  Failed: "failed",
  FailedInsufficientCapacity: "failed-insufficient-capacity",
} as const;
export type StateSubnet = (typeof StateSubnet)[keyof typeof StateSubnet] | (string & {});

export const stateSubnetSchema: EnumSchema<StateSubnet> = s.enumOf<StateSubnet>(StateSubnet);
