import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the VPC. */
export const StateVpc = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
} as const;
export type StateVpc = (typeof StateVpc)[keyof typeof StateVpc] | (string & {});

export const stateVpcSchema: EnumSchema<StateVpc> = s.enumOf<StateVpc>(StateVpc);
