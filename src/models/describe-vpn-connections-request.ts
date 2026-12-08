import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeVpnConnectionsRequest = {
  /**
   * One or more filters. customer-gateway-configuration - The configuration information for the
   * customer gateway. customer-gateway-id - The ID of a customer gateway associated with the VPN
   * connection. state - The state of the VPN connection (pending | available | deleting | deleted).
   * option.static-routes-only - Indicates whether the connection has static routes only. Used for
   * devices that do not support Border Gateway Protocol (BGP). route.destination-cidr-block - The
   * destination CIDR block. This corresponds to the subnet used in a customer data center. bgp-asn
   * - The BGP Autonomous System Number (
   */
  filters?: Filter[];
  /** One or more VPN connection IDs. Default: Describes your VPN connections. */
  vpnConnectionIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpnConnectionsRequestSchema: Schema<DescribeVpnConnectionsRequest> =
  s.object<DescribeVpnConnectionsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      vpnConnectionIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        filters: "Filters",
        vpnConnectionIds: "VpnConnectionIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
