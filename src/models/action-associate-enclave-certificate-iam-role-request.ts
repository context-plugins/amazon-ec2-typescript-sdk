import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateEnclaveCertificateIamRoleRequest = {
  /** @default "AssociateEnclaveCertificateIamRole" */
  action?: "AssociateEnclaveCertificateIamRole";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ARN of the ACM certificate with which to associate the IAM role. */
  certificateArn: string;
  /**
   * The ARN of the IAM role to associate with the ACM certificate. You can associate up to 16 IAM
   * roles with an ACM certificate.
   */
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

export const actionAssociateEnclaveCertificateIamRoleRequestSchema: Schema<ActionAssociateEnclaveCertificateIamRoleRequest> =
  s.object<ActionAssociateEnclaveCertificateIamRoleRequest>(
    {
      action: s.defaulted(
        s.literal("AssociateEnclaveCertificateIamRole"),
        "AssociateEnclaveCertificateIamRole",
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
