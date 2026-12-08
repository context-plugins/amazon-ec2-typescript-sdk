import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { staleIpPermissionSchema, type StaleIpPermission } from "./stale-ip-permission.js";

export type StaleSecurityGroup = {
  /** The description of the security group. */
  description?: string;
  /** The ID of the security group. */
  groupId?: string;
  /** The name of the security group. */
  groupName?: string;
  /** Information about the stale inbound rules in the security group. */
  staleIpPermissions?: StaleIpPermission[];
  /** Information about the stale outbound rules in the security group. */
  staleIpPermissionsEgress?: StaleIpPermission[];
  /** The ID of the VPC for the security group. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staleSecurityGroupSchema: Schema<StaleSecurityGroup> = s.object<StaleSecurityGroup>(
  {
    description: s.optional(s.string()),
    groupId: s.optional(s.string()),
    groupName: s.optional(s.string()),
    staleIpPermissions: s.optional(s.array(s.lazy(() => staleIpPermissionSchema))),
    staleIpPermissionsEgress: s.optional(s.array(s.lazy(() => staleIpPermissionSchema))),
    vpcId: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      groupId: "GroupId",
      groupName: "GroupName",
      staleIpPermissions: "StaleIpPermissions",
      staleIpPermissionsEgress: "StaleIpPermissionsEgress",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
