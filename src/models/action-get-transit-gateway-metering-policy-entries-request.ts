import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetTransitGatewayMeteringPolicyEntriesRequest = {
  /** @default "GetTransitGatewayMeteringPolicyEntries" */
  action?: "GetTransitGatewayMeteringPolicyEntries";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway metering policy to retrieve entries for. */
  transitGatewayMeteringPolicyId: string;
  /** One or more filters to apply when retrieving metering policy entries. */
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

export const actionGetTransitGatewayMeteringPolicyEntriesRequestSchema: Schema<ActionGetTransitGatewayMeteringPolicyEntriesRequest> =
  s.object<ActionGetTransitGatewayMeteringPolicyEntriesRequest>(
    {
      action: s.defaulted(
        s.literal("GetTransitGatewayMeteringPolicyEntries"),
        "GetTransitGatewayMeteringPolicyEntries",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMeteringPolicyId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
