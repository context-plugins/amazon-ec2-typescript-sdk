import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of VPC BPA. */
export const StateVpcBlockPublicAccessOptions = {
  DefaultState: "default-state",
  UpdateInProgress: "update-in-progress",
  UpdateComplete: "update-complete",
} as const;
export type StateVpcBlockPublicAccessOptions =
  | (typeof StateVpcBlockPublicAccessOptions)[keyof typeof StateVpcBlockPublicAccessOptions]
  | (string & {});

export const stateVpcBlockPublicAccessOptionsSchema: EnumSchema<StateVpcBlockPublicAccessOptions> =
  s.enumOf<StateVpcBlockPublicAccessOptions>(StateVpcBlockPublicAccessOptions);
