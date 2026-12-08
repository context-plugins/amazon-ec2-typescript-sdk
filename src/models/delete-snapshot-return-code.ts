import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { returnCodeSchema, type ReturnCode } from "./return-code.js";

export type DeleteSnapshotReturnCode = {
  /** The ID of the snapshot. */
  snapshotId?: string;
  /**
   * The result code from the snapshot deletion attempt. Possible values: success - The snapshot was
   * successfully deleted. skipped - The snapshot was not deleted because it's associated with other
   * AMIs. missing-permissions - The snapshot was not deleted because the role lacks DeleteSnapshot
   * permissions. For more information, see How Amazon EBS works with IAM. internal-error - The
   * snapshot was not deleted due to a server error. client-error - The snapshot was not deleted due
   * to a client configuration error. For details about an error, check the DeleteSnapshot event in
   * the CloudTrail event history. F
   */
  returnCode?: ReturnCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSnapshotReturnCodeSchema: Schema<DeleteSnapshotReturnCode> =
  s.object<DeleteSnapshotReturnCode>(
    {
      snapshotId: s.optional(s.string()),
      returnCode: s.optional(s.lazy(() => returnCodeSchema)),
      _keysMap: {
        snapshotId: "SnapshotId",
        returnCode: "ReturnCode",
      },
    },
    { additionalProperties: s.json() },
  );
