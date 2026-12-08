import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfacePermissionSchema,
  type NetworkInterfacePermission,
} from "./network-interface-permission.js";

export type CreateNetworkInterfacePermissionResult = {
  interfacePermission?: NetworkInterfacePermission;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkInterfacePermissionResultSchema: Schema<CreateNetworkInterfacePermissionResult> =
  s.object<CreateNetworkInterfacePermissionResult>(
    {
      interfacePermission: s.optional(s.lazy(() => networkInterfacePermissionSchema)),
      _keysMap: {
        interfacePermission: "InterfacePermission",
      },
    },
    { additionalProperties: s.json() },
  );
