import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateSubnetCidrBlockStateSchema,
  type StateSubnetCidrBlockState,
} from "./state-subnet-cidr-block-state.js";

export type SubnetCidrBlockState = {
  /** The state of a CIDR block. */
  state?: StateSubnetCidrBlockState;
  /** A message about the status of the CIDR block, if applicable. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetCidrBlockStateSchema: Schema<SubnetCidrBlockState> = s.object<SubnetCidrBlockState>(
  {
    state: s.optional(s.lazy(() => stateSubnetCidrBlockStateSchema)),
    statusMessage: s.optional(s.string()),
    _keysMap: {
      state: "State",
      statusMessage: "StatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
