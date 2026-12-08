import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateSecurityGroupQuotasForInterfaceRequest = {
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

export const validateSecurityGroupQuotasForInterfaceRequestSchema: Schema<ValidateSecurityGroupQuotasForInterfaceRequest> =
  s.object<ValidateSecurityGroupQuotasForInterfaceRequest>(
    {
      securityGroupIds: s.array(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        securityGroupIds: "SecurityGroupIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
