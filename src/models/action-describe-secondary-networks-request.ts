import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSecondaryNetworksRequest = {
  /** @default "DescribeSecondaryNetworks" */
  action?: "DescribeSecondaryNetworks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. The following are the possible values: ipv4-cidr-block-association.association-id
   * - The association ID for an IPv4 CIDR block associated with the secondary network.
   * ipv4-cidr-block-association.cidr-block - An IPv4 CIDR block associated with the secondary
   * network. ipv4-cidr-block-association.state - The state of an IPv4 CIDR block associated with
   * the secondary network. owner-id - The ID of the Amazon Web Services account that owns the
   * secondary network. secondary-network-id - The ID of the secondary network.
   * secondary-network-arn - The ARN of the secondary network. state - The stat
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The IDs of the secondary networks. */
  secondaryNetworkIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSecondaryNetworksRequestSchema: Schema<ActionDescribeSecondaryNetworksRequest> =
  s.object<ActionDescribeSecondaryNetworksRequest>(
    {
      action: s.defaulted(s.literal("DescribeSecondaryNetworks"), "DescribeSecondaryNetworks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      secondaryNetworkIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        secondaryNetworkIds: "SecondaryNetworkIds",
      },
    },
    { additionalProperties: s.json() },
  );
