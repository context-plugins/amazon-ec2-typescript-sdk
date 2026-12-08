import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdGroupPair = {
  /**
   * A description for the security group rule that references this user ID group pair. Constraints:
   * Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and
   * ._-:/()#,@[]+=;{}!$*
   */
  description?: string;
  /**
   * The ID of an Amazon Web Services account. For a referenced security group in another VPC, the
   * account ID of the referenced security group is returned in the response. If the referenced
   * security group is deleted, this value is not returned.
   */
  userId?: string;
  /**
   * [Default VPC] The name of the security group. For a security group in a nondefault VPC, use the
   * security group ID. For a referenced security group in another VPC, this value is not returned
   * if the referenced security group is deleted.
   */
  groupName?: string;
  /** The ID of the security group. */
  groupId?: string;
  /** The ID of the VPC for the referenced security group, if applicable. */
  vpcId?: string;
  /** The ID of the VPC peering connection, if applicable. */
  vpcPeeringConnectionId?: string;
  /** The status of a VPC peering connection, if applicable. */
  peeringStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdGroupPairSchema: Schema<UserIdGroupPair> = s.object<UserIdGroupPair>(
  {
    description: s.optional(s.string()),
    userId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    groupId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    vpcPeeringConnectionId: s.optional(s.string()),
    peeringStatus: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      userId: "UserId",
      groupName: "GroupName",
      groupId: "GroupId",
      vpcId: "VpcId",
      vpcPeeringConnectionId: "VpcPeeringConnectionId",
      peeringStatus: "PeeringStatus",
    },
  },
  { additionalProperties: s.json() },
);
