import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkInterfacePermissionsRequest = {
  /** @default "DescribeNetworkInterfacePermissions" */
  action?: "DescribeNetworkInterfacePermissions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The network interface permission IDs. */
  networkInterfacePermissionIds?: string[];
  /**
   * One or more filters. network-interface-permission.network-interface-permission-id - The ID of
   * the permission. network-interface-permission.network-interface-id - The ID of the network
   * interface. network-interface-permission.aws-account-id - The Amazon Web Services account ID.
   * network-interface-permission.aws-service - The Amazon Web Services service.
   * network-interface-permission.permission - The type of permission (INSTANCE-ATTACH |
   * EIP-ASSOCIATE).
   */
  filters?: Filter[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. If this parameter is not specified, up
   * to 50 results are returned by default. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeNetworkInterfacePermissionsRequestSchema: Schema<ActionDescribeNetworkInterfacePermissionsRequest> =
  s.object<ActionDescribeNetworkInterfacePermissionsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeNetworkInterfacePermissions"),
        "DescribeNetworkInterfacePermissions",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInterfacePermissionIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInterfacePermissionIds: "NetworkInterfacePermissionIds",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
