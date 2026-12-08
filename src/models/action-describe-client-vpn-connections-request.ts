import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeClientVpnConnectionsRequest = {
  /** @default "DescribeClientVpnConnections" */
  action?: "DescribeClientVpnConnections";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /**
   * One or more filters. Filter names and values are case-sensitive. connection-id - The ID of the
   * connection. username - For Active Directory client authentication, the user name of the client
   * who established the client connection.
   */
  filters?: Filter[];
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the nextToken value.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeClientVpnConnectionsRequestSchema: Schema<ActionDescribeClientVpnConnectionsRequest> =
  s.object<ActionDescribeClientVpnConnectionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeClientVpnConnections"), "DescribeClientVpnConnections"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
