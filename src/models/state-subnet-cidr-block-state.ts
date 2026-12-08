import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of a CIDR block. */
export const StateSubnetCidrBlockState = {
  Associating: "associating",
  Associated: "associated",
  Disassociating: "disassociating",
  Disassociated: "disassociated",
  Failing: "failing",
  Failed: "failed",
} as const;
export type StateSubnetCidrBlockState =
  | (typeof StateSubnetCidrBlockState)[keyof typeof StateSubnetCidrBlockState]
  | (string & {});

export const stateSubnetCidrBlockStateSchema: EnumSchema<StateSubnetCidrBlockState> =
  s.enumOf<StateSubnetCidrBlockState>(StateSubnetCidrBlockState);
