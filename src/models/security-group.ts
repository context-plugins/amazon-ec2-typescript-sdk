import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecurityGroup = {
  /** The ID of the security group. */
  groupId?: string;
  /** The outbound rules associated with the security group. */
  ipPermissionsEgress?: IpPermission[];
  /** Any tags assigned to the security group. */
  tags?: Tag[];
  /** The ID of the VPC for the security group. */
  vpcId?: string;
  /** The ARN of the security group. */
  securityGroupArn?: string;
  /** The Amazon Web Services account ID of the owner of the security group. */
  ownerId?: string;
  /** The name of the security group. */
  groupName?: string;
  /** A description of the security group. */
  description?: string;
  /** The inbound rules associated with the security group. */
  ipPermissions?: IpPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupSchema: Schema<SecurityGroup> = s.object<SecurityGroup>(
  {
    groupId: s.optional(s.string()),
    ipPermissionsEgress: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    vpcId: s.optional(s.string()),
    securityGroupArn: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    description: s.optional(s.string()),
    ipPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
    _keysMap: {
      groupId: "GroupId",
      ipPermissionsEgress: "IpPermissionsEgress",
      tags: "Tags",
      vpcId: "VpcId",
      securityGroupArn: "SecurityGroupArn",
      ownerId: "OwnerId",
      groupName: "GroupName",
      description: "Description",
      ipPermissions: "IpPermissions",
    },
  },
  { additionalProperties: s.json() },
);
