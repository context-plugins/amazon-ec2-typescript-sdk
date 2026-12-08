import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetTransitGatewayPolicyTableEntriesRequest = {
  /** @default "GetTransitGatewayPolicyTableEntries" */
  action?: "GetTransitGatewayPolicyTableEntries";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway policy table. */
  transitGatewayPolicyTableId: string;
  /**
   * One or more filters. The possible values are: policy-rule-number - The rule number for the
   * transit gateway policy table entry. target-route-table-id - The ID of the target route table.
   * policy-rule.source-ip - The source CIDR block for the policy rule. policy-rule.destination-ip -
   * The destination CIDR block for the policy rule. policy-rule.source-port - The source port or
   * port range for the policy rule. policy-rule.destination-port - The destination port or port
   * range for the policy rule. policy-rule.protocol - The protocol for the policy rule.
   * policy-rule.meta-data.key - The metadata key for t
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

export const actionGetTransitGatewayPolicyTableEntriesRequestSchema: Schema<ActionGetTransitGatewayPolicyTableEntriesRequest> =
  s.object<ActionGetTransitGatewayPolicyTableEntriesRequest>(
    {
      action: s.defaulted(
        s.literal("GetTransitGatewayPolicyTableEntries"),
        "GetTransitGatewayPolicyTableEntries",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayPolicyTableId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
