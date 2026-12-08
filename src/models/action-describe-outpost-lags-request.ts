import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeOutpostLagsRequest = {
  /** @default "DescribeOutpostLags" */
  action?: "DescribeOutpostLags";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Outpost LAGs. */
  outpostLagIds?: string[];
  /**
   * The filters to use for narrowing down the request. The following filters are supported:
   * service-link-virtual-interface-id - The ID of the service link virtual interface.
   * service-link-virtual-interface-arn - The ARN of the service link virtual interface. outpost-id
   * - The Outpost ID. outpost-arn - The Outpost ARN. owner-id - The ID of the Amazon Web Services
   * account that owns the service link virtual interface. vlan - The ID of the address pool.
   * local-address - The local address. peer-address - The peer address. peer-bgp-asn - The peer BGP
   * ASN. outpost-lag-id - The Outpost LAG ID. configuration-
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

export const actionDescribeOutpostLagsRequestSchema: Schema<ActionDescribeOutpostLagsRequest> =
  s.object<ActionDescribeOutpostLagsRequest>(
    {
      action: s.defaulted(s.literal("DescribeOutpostLags"), "DescribeOutpostLags"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      outpostLagIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        outpostLagIds: "OutpostLagIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
