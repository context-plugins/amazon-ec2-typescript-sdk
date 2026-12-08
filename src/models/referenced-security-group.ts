import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReferencedSecurityGroup = {
  /** The ID of the security group. */
  groupId?: string;
  /** The status of a VPC peering connection, if applicable. */
  peeringStatus?: string;
  /** The Amazon Web Services account ID. */
  userId?: string;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The ID of the VPC peering connection (if applicable). */
  vpcPeeringConnectionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referencedSecurityGroupSchema: Schema<ReferencedSecurityGroup> =
  s.object<ReferencedSecurityGroup>(
    {
      groupId: s.optional(s.string()),
      peeringStatus: s.optional(s.string()),
      userId: s.optional(s.string()),
      vpcId: s.optional(s.string()),
      vpcPeeringConnectionId: s.optional(s.string()),
      _keysMap: {
        groupId: "GroupId",
        peeringStatus: "PeeringStatus",
        userId: "UserId",
        vpcId: "VpcId",
        vpcPeeringConnectionId: "VpcPeeringConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
