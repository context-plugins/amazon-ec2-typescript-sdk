import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeVpnGatewaysRequest = {
  /**
   * One or more filters. amazon-side-asn - The Autonomous System Number (ASN) for the Amazon side
   * of the gateway. attachment.state - The current state of the attachment between the gateway and
   * the VPC (attaching | attached | detaching | detached). attachment.vpc-id - The ID of an
   * attached VPC. availability-zone - The Availability Zone for the virtual private gateway (if
   * applicable). state - The state of the virtual private gateway (pending | available | deleting |
   * deleted). tag: - The key/value combination of a tag assigned to the resource. Use the tag key
   * in the filter name and the tag value as t
   */
  filters?: Filter[];
  /**
   * One or more virtual private gateway IDs. Default: Describes all your virtual private gateways.
   */
  vpnGatewayIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVpnGatewaysRequestSchema: Schema<DescribeVpnGatewaysRequest> =
  s.object<DescribeVpnGatewaysRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      vpnGatewayIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        filters: "Filters",
        vpnGatewayIds: "VpnGatewayIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
