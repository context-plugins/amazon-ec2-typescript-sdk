import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCarrierGatewaysRequest = {
  /** @default "DescribeCarrierGateways" */
  action?: "DescribeCarrierGateways";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** One or more carrier gateway IDs. */
  carrierGatewayIds?: string[];
  /**
   * One or more filters. carrier-gateway-id - The ID of the carrier gateway. state - The state of
   * the carrier gateway (pending | failed | available | deleting | deleted). owner-id - The Amazon
   * Web Services account ID of the owner of the carrier gateway. tag: - The key/value combination
   * of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the
   * filter value. For example, to find all resources that have a tag with the key Owner and the
   * value TeamA, specify tag:Owner for the filter name and TeamA for the filter value. tag-key -
   * The key of a tag assigned to the reso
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

export const actionDescribeCarrierGatewaysRequestSchema: Schema<ActionDescribeCarrierGatewaysRequest> =
  s.object<ActionDescribeCarrierGatewaysRequest>(
    {
      action: s.defaulted(s.literal("DescribeCarrierGateways"), "DescribeCarrierGateways"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      carrierGatewayIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        carrierGatewayIds: "CarrierGatewayIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
