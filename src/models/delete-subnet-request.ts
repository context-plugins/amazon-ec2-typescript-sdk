import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSubnetRequest = {
  /** The ID of the subnet. */
  subnetId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubnetRequestSchema: Schema<DeleteSubnetRequest> = s.object<DeleteSubnetRequest>(
  {
    subnetId: s.string(),
    dryRun: s.optional(s.boolean()),
    _keysMap: {
      subnetId: "SubnetId",
      dryRun: "DryRun",
    },
  },
  { additionalProperties: s.json() },
);
