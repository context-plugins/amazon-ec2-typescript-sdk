import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetTransitGatewayPrefixListReferencesRequest = {
  /** @default "GetTransitGatewayPrefixListReferences" */
  action?: "GetTransitGatewayPrefixListReferences";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /**
   * One or more filters. The possible values are: attachment.resource-id - The ID of the resource
   * for the attachment. attachment.resource-type - The type of resource for the attachment. Valid
   * values are vpc | vpn | direct-connect-gateway | peering.
   * attachment.transit-gateway-attachment-id - The ID of the attachment. is-blackhole - Whether
   * traffic matching the route is blocked (true | false). prefix-list-id - The ID of the prefix
   * list. prefix-list-owner-id - The ID of the owner of the prefix list. state - The state of the
   * prefix list reference (pending | available | modifying | deleting).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTransitGatewayPrefixListReferencesRequestSchema: Schema<ActionGetTransitGatewayPrefixListReferencesRequest> =
  s.object<ActionGetTransitGatewayPrefixListReferencesRequest>(
    {
      action: s.defaulted(
        s.literal("GetTransitGatewayPrefixListReferences"),
        "GetTransitGatewayPrefixListReferences",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
