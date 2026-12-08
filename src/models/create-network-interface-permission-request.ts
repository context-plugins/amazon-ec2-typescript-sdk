import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type CreateNetworkInterfacePermissionRequest = {
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The Amazon Web Services account ID. */
  awsAccountId?: string;
  /** The Amazon Web Services service. Currently not supported. */
  awsService?: string;
  /** The type of permission to grant. */
  permission: Permission;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkInterfacePermissionRequestSchema: Schema<CreateNetworkInterfacePermissionRequest> =
  s.object<CreateNetworkInterfacePermissionRequest>(
    {
      networkInterfaceId: s.string(),
      awsAccountId: s.optional(s.string()),
      awsService: s.optional(s.string()),
      permission: permissionSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        networkInterfaceId: "NetworkInterfaceId",
        awsAccountId: "AwsAccountId",
        awsService: "AwsService",
        permission: "Permission",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
