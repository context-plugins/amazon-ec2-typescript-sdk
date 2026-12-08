import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeVpcEncryptionControlSchema,
  type ModeVpcEncryptionControl,
} from "./mode-vpc-encryption-control.js";
import {
  stateVpcEncryptionControlSchema,
  type StateVpcEncryptionControl,
} from "./state-vpc-encryption-control.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  vpcEncryptionControlExclusionsSchema,
  type VpcEncryptionControlExclusions,
} from "./vpc-encryption-control-exclusions.js";

export type VpcEncryptionControl = {
  /** The ID of the VPC associated with the encryption control configuration. */
  vpcId?: string;
  /** The ID of the VPC Encryption Control configuration. */
  vpcEncryptionControlId?: string;
  /** The encryption mode for the VPC Encryption Control configuration. */
  mode?: ModeVpcEncryptionControl;
  /** The current state of the VPC Encryption Control configuration. */
  state?: StateVpcEncryptionControl;
  /** A message providing additional information about the encryption control state. */
  stateMessage?: string;
  resourceExclusions?: VpcEncryptionControlExclusions;
  /** The tags assigned to the VPC Encryption Control configuration. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcEncryptionControlSchema: Schema<VpcEncryptionControl> = s.object<VpcEncryptionControl>(
  {
    vpcId: s.optional(s.string()),
    vpcEncryptionControlId: s.optional(s.string()),
    mode: s.optional(s.lazy(() => modeVpcEncryptionControlSchema)),
    state: s.optional(s.lazy(() => stateVpcEncryptionControlSchema)),
    stateMessage: s.optional(s.string()),
    resourceExclusions: s.optional(s.lazy(() => vpcEncryptionControlExclusionsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      vpcId: "VpcId",
      vpcEncryptionControlId: "VpcEncryptionControlId",
      mode: "Mode",
      state: "State",
      stateMessage: "StateMessage",
      resourceExclusions: "ResourceExclusions",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
