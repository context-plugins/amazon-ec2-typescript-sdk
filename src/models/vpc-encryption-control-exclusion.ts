import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateVpcEncryptionControlExclusionSchema,
  type StateVpcEncryptionControlExclusion,
} from "./state-vpc-encryption-control-exclusion.js";

export type VpcEncryptionControlExclusion = {
  /** The current state of the exclusion configuration. */
  state?: StateVpcEncryptionControlExclusion;
  /** A message providing additional information about the exclusion state. */
  stateMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEncryptionControlExclusionSchema: Schema<VpcEncryptionControlExclusion> =
  s.object<VpcEncryptionControlExclusion>(
    {
      state: s.optional(s.lazy(() => stateVpcEncryptionControlExclusionSchema)),
      stateMessage: s.optional(s.string()),
      _keysMap: {
        state: "State",
        stateMessage: "StateMessage",
      },
    },
    { additionalProperties: s.json() },
  );
