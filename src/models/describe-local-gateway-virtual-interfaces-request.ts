import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeLocalGatewayVirtualInterfacesRequest = {
  /** The IDs of the virtual interfaces. */
  localGatewayVirtualInterfaceIds?: string[];
  /**
   * One or more filters. local-address - The local address. local-bgp-asn - The Border Gateway
   * Protocol (BGP) Autonomous System Number (ASN) of the local gateway. local-gateway-id - The ID
   * of the local gateway. local-gateway-virtual-interface-id - The ID of the virtual interface.
   * owner-id - The ID of the Amazon Web Services account that owns the local gateway virtual
   * interface. peer-address - The peer address. peer-bgp-asn - The peer BGP ASN. vlan - The ID of
   * the VLAN.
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

export const describeLocalGatewayVirtualInterfacesRequestSchema: Schema<DescribeLocalGatewayVirtualInterfacesRequest> =
  s.object<DescribeLocalGatewayVirtualInterfacesRequest>(
    {
      localGatewayVirtualInterfaceIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayVirtualInterfaceIds: "LocalGatewayVirtualInterfaceIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
