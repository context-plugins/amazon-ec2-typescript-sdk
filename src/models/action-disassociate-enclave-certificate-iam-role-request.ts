import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisassociateEnclaveCertificateIamRoleRequest = {
  /** @default "DisassociateEnclaveCertificateIamRole" */
  action?: "DisassociateEnclaveCertificateIamRole";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ARN of the ACM certificate from which to disassociate the IAM role. */
  certificateArn: string;
  /** The ARN of the IAM role to disassociate. */
  roleArn: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisassociateEnclaveCertificateIamRoleRequestSchema: Schema<ActionDisassociateEnclaveCertificateIamRoleRequest> =
  s.object<ActionDisassociateEnclaveCertificateIamRoleRequest>(
    {
      action: s.defaulted(
        s.literal("DisassociateEnclaveCertificateIamRole"),
        "DisassociateEnclaveCertificateIamRole",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      certificateArn: s.string(),
      roleArn: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        certificateArn: "CertificateArn",
        roleArn: "RoleArn",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
