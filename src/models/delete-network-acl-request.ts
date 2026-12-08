import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkAclRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network ACL. */
  networkAclId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkAclRequestSchema: Schema<DeleteNetworkAclRequest> =
  s.object<DeleteNetworkAclRequest>(
    {
      dryRun: s.optional(s.boolean()),
      networkAclId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        networkAclId: "NetworkAclId",
      },
    },
    { additionalProperties: s.json() },
  );
