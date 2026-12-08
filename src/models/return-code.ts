import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The result code from the snapshot deletion attempt. Possible values: success - The snapshot was
 * successfully deleted. skipped - The snapshot was not deleted because it's associated with other
 * AMIs. missing-permissions - The snapshot was not deleted because the role lacks DeleteSnapshot
 * permissions. For more information, see How Amazon EBS works with IAM. internal-error - The
 * snapshot was not deleted due to a server error. client-error - The snapshot was not deleted due
 * to a client configuration error. For details about an error, check the DeleteSnapshot event in
 * the CloudTrail event history. F
 */
export const ReturnCode = {
  Success: "success",
  Skipped: "skipped",
  MissingPermissions: "missing-permissions",
  InternalError: "internal-error",
  ClientError: "client-error",
} as const;
export type ReturnCode = (typeof ReturnCode)[keyof typeof ReturnCode] | (string & {});

export const returnCodeSchema: EnumSchema<ReturnCode> = s.enumOf<ReturnCode>(ReturnCode);
