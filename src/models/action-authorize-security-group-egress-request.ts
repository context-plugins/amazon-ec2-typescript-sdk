import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAuthorizeSecurityGroupEgressRequest = {
  /** @default "AuthorizeSecurityGroupEgress" */
  action?: "AuthorizeSecurityGroupEgress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The tags applied to the security group rule. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the security group. */
  groupId: string;
  /** Not supported. Use IP permissions instead. */
  sourceSecurityGroupName?: string;
  /** Not supported. Use IP permissions instead. */
  sourceSecurityGroupOwnerId?: string;
  /** Not supported. Use IP permissions instead. */
  ipProtocol?: string;
  /** Not supported. Use IP permissions instead. */
  fromPort?: number;
  /** Not supported. Use IP permissions instead. */
  toPort?: number;
  /** Not supported. Use IP permissions instead. */
  cidrIp?: string;
  /** The permissions for the security group rules. */
  ipPermissions?: IpPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAuthorizeSecurityGroupEgressRequestSchema: Schema<ActionAuthorizeSecurityGroupEgressRequest> =
  s.object<ActionAuthorizeSecurityGroupEgressRequest>(
    {
      action: s.defaulted(s.literal("AuthorizeSecurityGroupEgress"), "AuthorizeSecurityGroupEgress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      groupId: s.string(),
      sourceSecurityGroupName: s.optional(s.string()),
      sourceSecurityGroupOwnerId: s.optional(s.string()),
      ipProtocol: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      cidrIp: s.optional(s.string()),
      ipPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
        groupId: "GroupId",
        sourceSecurityGroupName: "SourceSecurityGroupName",
        sourceSecurityGroupOwnerId: "SourceSecurityGroupOwnerId",
        ipProtocol: "IpProtocol",
        fromPort: "FromPort",
        toPort: "ToPort",
        cidrIp: "CidrIp",
        ipPermissions: "IpPermissions",
      },
    },
    { additionalProperties: s.json() },
  );
