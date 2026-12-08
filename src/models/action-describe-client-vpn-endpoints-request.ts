import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeClientVpnEndpointsRequest = {
  /** @default "DescribeClientVpnEndpoints" */
  action?: "DescribeClientVpnEndpoints";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointIds?: string[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the nextToken value.
   */
  maxResults?: number;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * One or more filters. Filter names and values are case-sensitive. endpoint-id - The ID of the
   * Client VPN endpoint. transport-protocol - The transport protocol (tcp | udp).
   */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeClientVpnEndpointsRequestSchema: Schema<ActionDescribeClientVpnEndpointsRequest> =
  s.object<ActionDescribeClientVpnEndpointsRequest>(
    {
      action: s.defaulted(s.literal("DescribeClientVpnEndpoints"), "DescribeClientVpnEndpoints"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointIds: "ClientVpnEndpointIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
