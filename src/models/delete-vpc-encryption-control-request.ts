import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpcEncryptionControlRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the VPC Encryption Control resource to delete. */
  vpcEncryptionControlId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpcEncryptionControlRequestSchema: Schema<DeleteVpcEncryptionControlRequest> =
  s.object<DeleteVpcEncryptionControlRequest>(
    {
      dryRun: s.optional(s.boolean()),
      vpcEncryptionControlId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        vpcEncryptionControlId: "VpcEncryptionControlId",
      },
    },
    { additionalProperties: s.json() },
  );
