import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyVpcTenancyRequest = {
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

export const modifyVpcTenancyRequestSchema: Schema<ModifyVpcTenancyRequest> =
  s.object<ModifyVpcTenancyRequest>(
    {
      vpcId: s.string(),
      instanceTenancy: s.defaulted(s.literal("default"), "default"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        vpcId: "VpcId",
        instanceTenancy: "InstanceTenancy",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
