import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkInterfacesRequest = {
  /** @default "DescribeNetworkInterfaces" */
  action?: "DescribeNetworkInterfaces";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. You cannot specify this parameter and
   * the network interface IDs parameter in the same request. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The network interface IDs. Default: Describes all your network interfaces. */
  networkInterfaceIds?: string[];
  /**
   * One or more filters. association.allocation-id - The allocation ID returned when you allocated
   * the Elastic IP address (IPv4) for your network interface. association.association-id - The
   * association ID returned when the network interface was associated with an IPv4 address.
   * addresses.association.owner-id - The owner ID of the addresses associated with the network
   * interface. addresses.association.public-ip - The association ID returned when the network
   * interface was associated with the Elastic IP address (IPv4). addresses.primary - Whether the
   * private IPv4 address is the primary IP address assoc
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeNetworkInterfacesRequestSchema: Schema<ActionDescribeNetworkInterfacesRequest> =
  s.object<ActionDescribeNetworkInterfacesRequest>(
    {
      action: s.defaulted(s.literal("DescribeNetworkInterfaces"), "DescribeNetworkInterfaces"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      includeManagedResources: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      networkInterfaceIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        includeManagedResources: "IncludeManagedResources",
        dryRun: "DryRun",
        networkInterfaceIds: "NetworkInterfaceIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
