import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateSecurityGroupRequest = {
  /** @default "CreateSecurityGroup" */
  action?: "CreateSecurityGroup";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A description for the security group. Constraints: Up to 255 characters in length Valid
   * characters: a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&;{}!$*
   */
  description: string;
  /**
   * The name of the security group. Names are case-insensitive and must be unique within the VPC.
   * Constraints: Up to 255 characters in length. Can't start with sg-. Valid characters: a-z, A-Z,
   * 0-9, spaces, and ._-:/()#,@[]+=&;{}!$*
   */
  groupName: string;
  /** The ID of the VPC. Required for a nondefault VPC. */
  vpcId?: string;
  /** The tags to assign to the security group. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateSecurityGroupRequestSchema: Schema<ActionCreateSecurityGroupRequest> =
  s.object<ActionCreateSecurityGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateSecurityGroup"), "CreateSecurityGroup"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      description: s.string(),
      groupName: s.string(),
      vpcId: s.optional(s.string()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        groupName: "GroupName",
        vpcId: "VpcId",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
