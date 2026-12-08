import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetAssociatedEnclaveCertificateIamRolesRequest = {
  /** @default "GetAssociatedEnclaveCertificateIamRoles" */
  action?: "GetAssociatedEnclaveCertificateIamRoles";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ARN of the ACM certificate for which to view the associated IAM roles, encryption keys, and
   * Amazon S3 object information.
   */
  certificateArn: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAssociatedEnclaveCertificateIamRolesRequestSchema: Schema<ActionGetAssociatedEnclaveCertificateIamRolesRequest> =
  s.object<ActionGetAssociatedEnclaveCertificateIamRolesRequest>(
    {
      action: s.defaulted(
        s.literal("GetAssociatedEnclaveCertificateIamRoles"),
        "GetAssociatedEnclaveCertificateIamRoles",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      certificateArn: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        certificateArn: "CertificateArn",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
