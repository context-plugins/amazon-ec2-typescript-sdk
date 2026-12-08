import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of permission. */
export const PermissionNetworkInterfacePermission = {
  InstanceAttach: "INSTANCE-ATTACH",
  EipAssociate: "EIP-ASSOCIATE",
} as const;
export type PermissionNetworkInterfacePermission =
  | (typeof PermissionNetworkInterfacePermission)[keyof typeof PermissionNetworkInterfacePermission]
  | (string & {});

export const permissionNetworkInterfacePermissionSchema: EnumSchema<PermissionNetworkInterfacePermission> =
  s.enumOf<PermissionNetworkInterfacePermission>(PermissionNetworkInterfacePermission);
