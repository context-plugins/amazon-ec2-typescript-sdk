import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeClientVpnAuthorizationRulesRequest = {
  /** @default "DescribeClientVpnAuthorizationRules" */
  action?: "DescribeClientVpnAuthorizationRules";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Client VPN endpoint. */
  clientVpnEndpointId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The token to retrieve the next page of results. */
  nextToken?: string;
  /**
   * One or more filters. Filter names and values are case-sensitive. description - The description
   * of the authorization rule. destination-cidr - The CIDR of the network to which the
   * authorization rule applies. group-id - The ID of the Active Directory group to which the
   * authorization rule grants access.
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return for the request in a single page. The remaining results
   * can be seen by sending another request with the nextToken value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeClientVpnAuthorizationRulesRequestSchema: Schema<ActionDescribeClientVpnAuthorizationRulesRequest> =
  s.object<ActionDescribeClientVpnAuthorizationRulesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeClientVpnAuthorizationRules"),
        "DescribeClientVpnAuthorizationRules",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      clientVpnEndpointId: s.string(),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        clientVpnEndpointId: "ClientVpnEndpointId",
        dryRun: "DryRun",
        nextToken: "NextToken",
        filters: "Filters",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
