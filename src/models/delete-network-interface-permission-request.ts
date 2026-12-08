import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInterfacePermissionRequest = {
  /** The ID of the network interface permission. */
  networkInterfacePermissionId: string;
  /**
   * Specify true to remove the permission even if the network interface is attached to an instance.
   */
  force?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInterfacePermissionRequestSchema: Schema<DeleteNetworkInterfacePermissionRequest> =
  s.object<DeleteNetworkInterfacePermissionRequest>(
    {
      networkInterfacePermissionId: s.string(),
      force: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        networkInterfacePermissionId: "NetworkInterfacePermissionId",
        force: "Force",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
