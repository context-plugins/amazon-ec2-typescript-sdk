import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the CIDR block. */
export const StateVpcCidrBlockState = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  Failing: "failing",
  Failed: "failed",
} as const;
export type StateVpcCidrBlockState =
  | (typeof StateVpcCidrBlockState)[keyof typeof StateVpcCidrBlockState]
  | (string & {});

export const stateVpcCidrBlockStateSchema: EnumSchema<StateVpcCidrBlockState> =
  s.enumOf<StateVpcCidrBlockState>(StateVpcCidrBlockState);
