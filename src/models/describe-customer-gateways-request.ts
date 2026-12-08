import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeCustomerGatewaysRequest = {
  /** One or more customer gateway IDs. Default: Describes all your customer gateways. */
  customerGatewayIds?: string[];
  /**
   * One or more filters. bgp-asn - The customer gateway's Border Gateway Protocol (BGP) Autonomous
   * System Number (ASN). customer-gateway-id - The ID of the customer gateway. ip-address - The IP
   * address of the customer gateway device's external interface. state - The state of the customer
   * gateway (pending | available | deleting | deleted). type - The type of customer gateway.
   * Currently, the only supported type is ipsec.1. tag: - The key/value combination of a tag
   * assigned to the resource. Use the tag key in the filter name and the tag value as the filter
   * value. For example, to find all resources th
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

export const describeCustomerGatewaysRequestSchema: Schema<DescribeCustomerGatewaysRequest> =
  s.object<DescribeCustomerGatewaysRequest>(
    {
      customerGatewayIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        customerGatewayIds: "CustomerGatewayIds",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
