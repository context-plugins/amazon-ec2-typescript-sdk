import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateVpcCidrBlockStateSchema, type StateVpcCidrBlockState } from "./state-vpc-cidr-block-state.js";

export type VpcCidrBlockState = {
  /** The state of the CIDR block. */
  state?: StateVpcCidrBlockState;
  /** A message about the status of the CIDR block, if applicable. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcCidrBlockStateSchema: Schema<VpcCidrBlockState> = s.object<VpcCidrBlockState>(
  {
    state: s.optional(s.lazy(() => stateVpcCidrBlockStateSchema)),
    statusMessage: s.optional(s.string()),
    _keysMap: {
      state: "State",
      statusMessage: "StatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
