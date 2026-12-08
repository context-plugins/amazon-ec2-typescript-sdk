import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecurityGroupForVpc = {
  /** The security group's description. */
  description?: string;
  /** The security group name. */
  groupName?: string;
  /** The security group owner ID. */
  ownerId?: string;
  /** The security group ID. */
  groupId?: string;
  /** The security group tags. */
  tags?: Tag[];
  /** The VPC ID in which the security group was created. */
  primaryVpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupForVpcSchema: Schema<SecurityGroupForVpc> = s.object<SecurityGroupForVpc>(
  {
    description: s.optional(s.string()),
    groupName: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    groupId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    primaryVpcId: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      groupName: "GroupName",
      ownerId: "OwnerId",
      groupId: "GroupId",
      tags: "Tags",
      primaryVpcId: "PrimaryVpcId",
    },
  },
  { additionalProperties: s.json() },
);
