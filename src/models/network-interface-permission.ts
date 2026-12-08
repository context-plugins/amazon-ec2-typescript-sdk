import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfacePermissionStateSchema,
  type NetworkInterfacePermissionState,
} from "./network-interface-permission-state.js";
import {
  permissionNetworkInterfacePermissionSchema,
  type PermissionNetworkInterfacePermission,
} from "./permission-network-interface-permission.js";

export type NetworkInterfacePermission = {
  /** The ID of the network interface permission. */
  networkInterfacePermissionId?: string;
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The Amazon Web Services account ID. */
  awsAccountId?: string;
  /** The Amazon Web Services service. */
  awsService?: string;
  /** The type of permission. */
  permission?: PermissionNetworkInterfacePermission;
  permissionState?: NetworkInterfacePermissionState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfacePermissionSchema: Schema<NetworkInterfacePermission> =
  s.object<NetworkInterfacePermission>(
    {
      networkInterfacePermissionId: s.optional(s.string()),
      networkInterfaceId: s.optional(s.string()),
      awsAccountId: s.optional(s.string()),
      awsService: s.optional(s.string()),
      permission: s.optional(s.lazy(() => permissionNetworkInterfacePermissionSchema)),
      permissionState: s.optional(s.lazy(() => networkInterfacePermissionStateSchema)),
      _keysMap: {
        networkInterfacePermissionId: "NetworkInterfacePermissionId",
        networkInterfaceId: "NetworkInterfaceId",
        awsAccountId: "AwsAccountId",
        awsService: "AwsService",
        permission: "Permission",
        permissionState: "PermissionState",
      },
    },
    { additionalProperties: s.json() },
  );
