import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeClientVpnTargetNetworksRequest = {
  /** @default "DescribeClientVpnTargetNetworks" */
  action?: "DescribeClientVpnTargetNetworks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /** The IDs of the target network associations. */
  associationIds?: string[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the nextToken value.
   */
  maxResults?: number;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * One or more filters. Filter names and values are case-sensitive. association-id - The ID of the
   * association. target-network-id - The ID of the subnet specified as the target network. vpc-id -
   * The ID of the VPC in which the target network is located.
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

export const actionDescribeClientVpnTargetNetworksRequestSchema: Schema<ActionDescribeClientVpnTargetNetworksRequest> =
  s.object<ActionDescribeClientVpnTargetNetworksRequest>(
    {
      action: s.defaulted(s.literal("DescribeClientVpnTargetNetworks"), "DescribeClientVpnTargetNetworks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      associationIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        associationIds: "AssociationIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
