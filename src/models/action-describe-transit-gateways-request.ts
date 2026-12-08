import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTransitGatewaysRequest = {
  /** @default "DescribeTransitGateways" */
  action?: "DescribeTransitGateways";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the transit gateways. */
  transitGatewayIds?: string[];
  /**
   * One or more filters. The possible values are: options.propagation-default-route-table-id - The
   * ID of the default propagation route table. options.amazon-side-asn - The private ASN for the
   * Amazon side of a BGP session. options.association-default-route-table-id - The ID of the
   * default association route table. options.auto-accept-shared-attachments - Indicates whether
   * there is automatic acceptance of attachment requests (enable | disable).
   * options.default-route-table-association - Indicates whether resource attachments are
   * automatically associated with the default association route table (enable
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

export const actionDescribeTransitGatewaysRequestSchema: Schema<ActionDescribeTransitGatewaysRequest> =
  s.object<ActionDescribeTransitGatewaysRequest>(
    {
      action: s.defaulted(s.literal("DescribeTransitGateways"), "DescribeTransitGateways"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayIds: "TransitGatewayIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
