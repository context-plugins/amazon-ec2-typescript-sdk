import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteSnapshotReturnCodeSchema,
  type DeleteSnapshotReturnCode,
} from "./delete-snapshot-return-code.js";

export type DeregisterImageResult = {
  /** Returns true if the request succeeds; otherwise, it returns an error. */
  return?: boolean;
  /**
   * The deletion result for each snapshot associated with the AMI, including the snapshot ID and
   * its success or error code.
   */
  deleteSnapshotResults?: DeleteSnapshotReturnCode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterImageResultSchema: Schema<DeregisterImageResult> = s.object<DeregisterImageResult>(
  {
    return: s.optional(s.boolean()),
    deleteSnapshotResults: s.optional(s.array(s.lazy(() => deleteSnapshotReturnCodeSchema))),
    _keysMap: {
      return: "Return",
      deleteSnapshotResults: "DeleteSnapshotResults",
    },
  },
  { additionalProperties: s.json() },
);
