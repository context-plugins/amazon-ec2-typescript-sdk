import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInterfacePermissionSchema,
  type NetworkInterfacePermission,
} from "./network-interface-permission.js";

export type DescribeNetworkInterfacePermissionsResult = {
  /** The network interface permissions. */
  networkInterfacePermissions?: NetworkInterfacePermission[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInterfacePermissionsResultSchema: Schema<DescribeNetworkInterfacePermissionsResult> =
  s.object<DescribeNetworkInterfacePermissionsResult>(
    {
      networkInterfacePermissions: s.optional(s.array(s.lazy(() => networkInterfacePermissionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInterfacePermissions: "NetworkInterfacePermissions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
