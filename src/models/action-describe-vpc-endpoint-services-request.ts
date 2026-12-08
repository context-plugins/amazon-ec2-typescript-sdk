import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEndpointServicesRequest = {
  /** @default "DescribeVpcEndpointServices" */
  action?: "DescribeVpcEndpointServices";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The service names. */
  serviceNames?: string[];
  /**
   * The filters. owner - The ID or alias of the Amazon Web Services account that owns the service.
   * service-name - The name of the service. service-region - The Region of the service.
   * service-type - The type of service (Interface | Gateway | GatewayLoadBalancer).
   * supported-ip-address-types - The IP address type (ipv4 | ipv6). tag: - The key/value
   * combination of a tag assigned to the resource. Use the tag key in the filter name and the tag
   * value as the filter value. For example, to find all resources that have a tag with the key
   * Owner and the value TeamA, specify tag:Owner for the filter name and Te
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. The request returns a token that you
   * can specify in a subsequent call to get the next set of results. Constraint: If the value is
   * greater than 1,000, we return only 1,000 items.
   */
  maxResults?: number;
  /** The token for the next set of items to return. (You received this token from a prior call.) */
  nextToken?: string;
  /** The service Regions. */
  serviceRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEndpointServicesRequestSchema: Schema<ActionDescribeVpcEndpointServicesRequest> =
  s.object<ActionDescribeVpcEndpointServicesRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcEndpointServices"), "DescribeVpcEndpointServices"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceNames: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      serviceRegions: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceNames: "ServiceNames",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        serviceRegions: "ServiceRegions",
      },
    },
    { additionalProperties: s.json() },
  );
