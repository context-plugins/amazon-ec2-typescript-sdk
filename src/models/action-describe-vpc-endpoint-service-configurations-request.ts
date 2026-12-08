import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEndpointServiceConfigurationsRequest = {
  /** @default "DescribeVpcEndpointServiceConfigurations" */
  action?: "DescribeVpcEndpointServiceConfigurations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the endpoint services. */
  serviceIds?: string[];
  /**
   * The filters. service-name - The name of the service. service-id - The ID of the service.
   * service-state - The state of the service (Pending | Available | Deleting | Deleted | Failed).
   * supported-ip-address-types - The IP address type (ipv4 | ipv6). tag: - The key/value
   * combination of a tag assigned to the resource. Use the tag key in the filter name and the tag
   * value as the filter value. For example, to find all resources that have a tag with the key
   * Owner and the value TeamA, specify tag:Owner for the filter name and TeamA for the filter
   * value. tag-key - The key of a tag assigned to the resourc
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * of the initial request can be seen by sending another request with the returned NextToken
   * value. This value can be between 5 and 1,000; if MaxResults is given a value larger than 1,000,
   * only 1,000 results are returned.
   */
  maxResults?: number;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEndpointServiceConfigurationsRequestSchema: Schema<ActionDescribeVpcEndpointServiceConfigurationsRequest> =
  s.object<ActionDescribeVpcEndpointServiceConfigurationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeVpcEndpointServiceConfigurations"),
        "DescribeVpcEndpointServiceConfigurations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      serviceIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        serviceIds: "ServiceIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
