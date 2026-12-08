import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionSearchTransitGatewayMulticastGroupsRequest = {
  /** @default "SearchTransitGatewayMulticastGroups" */
  action?: "SearchTransitGatewayMulticastGroups";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway multicast domain. */
  transitGatewayMulticastDomainId: string;
  /**
   * One or more filters. The possible values are: group-ip-address - The IP address of the transit
   * gateway multicast group. is-group-member - The resource is a group member. Valid values are
   * true | false. is-group-source - The resource is a group source. Valid values are true | false.
   * member-type - The member type. Valid values are igmp | static. resource-id - The ID of the
   * resource. resource-type - The type of resource. Valid values are vpc | vpn |
   * direct-connect-gateway | tgw-peering. source-type - The source type. Valid values are igmp |
   * static. subnet-id - The ID of the subnet. transit-gateway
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

export const actionSearchTransitGatewayMulticastGroupsRequestSchema: Schema<ActionSearchTransitGatewayMulticastGroupsRequest> =
  s.object<ActionSearchTransitGatewayMulticastGroupsRequest>(
    {
      action: s.defaulted(
        s.literal("SearchTransitGatewayMulticastGroups"),
        "SearchTransitGatewayMulticastGroups",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMulticastDomainId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMulticastDomainId: "TransitGatewayMulticastDomainId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
