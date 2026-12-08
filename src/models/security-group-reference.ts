import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroupReference = {
  /** The ID of your security group. */
  groupId?: string;
  /** The ID of the VPC with the referencing security group. */
  referencingVpcId?: string;
  /**
   * The ID of the VPC peering connection (if applicable). For more information about security group
   * referencing for peering connections, see Update your security groups to reference peer security
   * groups in the VPC Peering Guide.
   */
  vpcPeeringConnectionId?: string;
  /** The ID of the transit gateway (if applicable). */
  transitGatewayId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupReferenceSchema: Schema<SecurityGroupReference> = s.object<SecurityGroupReference>(
  {
    groupId: s.optional(s.string()),
    referencingVpcId: s.optional(s.string()),
    vpcPeeringConnectionId: s.optional(s.string()),
    transitGatewayId: s.optional(s.string()),
    _keysMap: {
      groupId: "GroupId",
      referencingVpcId: "ReferencingVpcId",
      vpcPeeringConnectionId: "VpcPeeringConnectionId",
      transitGatewayId: "TransitGatewayId",
    },
  },
  { additionalProperties: s.json() },
);
