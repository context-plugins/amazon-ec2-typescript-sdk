import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest = {
  /** @default "DescribeLocalGatewayRouteTableVpcAssociations" */
  action?: "DescribeLocalGatewayRouteTableVpcAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the associations. */
  localGatewayRouteTableVpcAssociationIds?: string[];
  /**
   * One or more filters. local-gateway-id - The ID of a local gateway.
   * local-gateway-route-table-arn - The Amazon Resource Name (ARN) of the local gateway route table
   * for the association. local-gateway-route-table-id - The ID of the local gateway route table.
   * local-gateway-route-table-vpc-association-id - The ID of the association. owner-id - The ID of
   * the Amazon Web Services account that owns the local gateway route table for the association.
   * state - The state of the association. vpc-id - The ID of the VPC.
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

export const actionDescribeLocalGatewayRouteTableVpcAssociationsRequestSchema: Schema<ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest> =
  s.object<ActionDescribeLocalGatewayRouteTableVpcAssociationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeLocalGatewayRouteTableVpcAssociations"),
        "DescribeLocalGatewayRouteTableVpcAssociations",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayRouteTableVpcAssociationIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayRouteTableVpcAssociationIds: "LocalGatewayRouteTableVpcAssociationIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
