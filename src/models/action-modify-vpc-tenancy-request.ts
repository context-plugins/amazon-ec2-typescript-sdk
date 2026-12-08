import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpcTenancyRequest = {
  /** @default "ModifyVpcTenancy" */
  action?: "ModifyVpcTenancy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the VPC. */
  vpcId: string;
  /** The instance tenancy attribute for the VPC. @default "default" */
  instanceTenancy?: "default";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpcTenancyRequestSchema: Schema<ActionModifyVpcTenancyRequest> =
  s.object<ActionModifyVpcTenancyRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpcTenancy"), "ModifyVpcTenancy"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpcId: s.string(),
      instanceTenancy: s.defaulted(s.literal("default"), "default"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpcId: "VpcId",
        instanceTenancy: "InstanceTenancy",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
