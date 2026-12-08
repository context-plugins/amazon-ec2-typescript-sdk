import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePlacementGroupRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The name of the placement group. */
  groupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePlacementGroupRequestSchema: Schema<DeletePlacementGroupRequest> =
  s.object<DeletePlacementGroupRequest>(
    {
      dryRun: s.optional(s.boolean()),
      groupName: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
