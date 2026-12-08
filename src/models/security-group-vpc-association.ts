import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateSecurityGroupVpcAssociationSchema,
  type StateSecurityGroupVpcAssociation,
} from "./state-security-group-vpc-association.js";

export type SecurityGroupVpcAssociation = {
  /** The association's security group ID. */
  groupId?: string;
  /** The association's VPC ID. */
  vpcId?: string;
  /** The Amazon Web Services account ID of the owner of the VPC. */
  vpcOwnerId?: string;
  /** The association's state. */
  state?: StateSecurityGroupVpcAssociation;
  /** The association's state reason. */
  stateReason?: string;
  /** The Amazon Web Services account ID of the owner of the security group. */
  groupOwnerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupVpcAssociationSchema: Schema<SecurityGroupVpcAssociation> =
  s.object<SecurityGroupVpcAssociation>(
    {
      groupId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      vpcOwnerId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateSecurityGroupVpcAssociationSchema)),
      stateReason: s.optional(s.string()),
      groupOwnerId: s.optional(s.string()),
      _keysMap: {
        groupId: "GroupId",
        vpcId: "VpcId",
        vpcOwnerId: "VpcOwnerId",
        state: "State",
        stateReason: "StateReason",
        groupOwnerId: "GroupOwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
