import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionValidateSecurityGroupQuotasForInterfaceRequest = {
  /** @default "ValidateSecurityGroupQuotasForInterface" */
  action?: "ValidateSecurityGroupQuotasForInterface";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IDs of the security groups to validate for association with a single network interface. You
   * must specify at least one ID, and each ID must be unique. The number of IDs cannot exceed the
   * maximum number of security groups allowed per network interface.
   */
  securityGroupIds: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionValidateSecurityGroupQuotasForInterfaceRequestSchema: Schema<ActionValidateSecurityGroupQuotasForInterfaceRequest> =
  s.object<ActionValidateSecurityGroupQuotasForInterfaceRequest>(
    {
      action: s.defaulted(
        s.literal("ValidateSecurityGroupQuotasForInterface"),
        "ValidateSecurityGroupQuotasForInterface",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      securityGroupIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        securityGroupIds: "SecurityGroupIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
