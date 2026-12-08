import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import {
  securityGroupRuleDescriptionSchema,
  type SecurityGroupRuleDescription,
} from "./security-group-rule-description.js";

export type UpdateSecurityGroupRuleDescriptionsIngressRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The ID of the security group. You must specify either the security group ID or the security
   * group name in the request. For security groups in a nondefault VPC, you must specify the
   * security group ID.
   */
  groupId?: string;
  /**
   * [Default VPC] The name of the security group. You must specify either the security group ID or
   * the security group name. For security groups in a nondefault VPC, you must specify the security
   * group ID.
   */
  groupName?: string;
  /**
   * The IP permissions for the security group rule. You must specify either IP permissions or a
   * description.
   */
  ipPermissions?: IpPermission[];
  /**
   * The description for the ingress security group rules. You must specify either a description or
   * IP permissions.
   */
  securityGroupRuleDescriptions?: SecurityGroupRuleDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSecurityGroupRuleDescriptionsIngressRequestSchema: Schema<UpdateSecurityGroupRuleDescriptionsIngressRequest> =
  s.object<UpdateSecurityGroupRuleDescriptionsIngressRequest>(
    {
      dryRun: s.optional(s.boolean()),
      groupId: s.optional(s.string()),
      groupName: s.optional(s.string()),
      ipPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      securityGroupRuleDescriptions: s.optional(s.array(s.lazy(() => securityGroupRuleDescriptionSchema))),
      _keysMap: {
        dryRun: "DryRun",
        groupId: "GroupId",
        groupName: "GroupName",
        ipPermissions: "IpPermissions",
        securityGroupRuleDescriptions: "SecurityGroupRuleDescriptions",
      },
    },
    { additionalProperties: s.json() },
  );
