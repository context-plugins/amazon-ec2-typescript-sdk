import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEndpointAssociationsRequest = {
  /** @default "DescribeVpcEndpointAssociations" */
  action?: "DescribeVpcEndpointAssociations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the VPC endpoints. */
  vpcEndpointIds?: string[];
  /**
   * The filters. vpc-endpoint-id - The ID of the VPC endpoint. associated-resource-accessibility -
   * The association state. When the state is accessible, it returns AVAILABLE. When the state is
   * inaccessible, it returns PENDING or FAILED. association-id - The ID of the VPC endpoint
   * association. associated-resource-id - The ID of the associated resource configuration.
   * service-network-arn - The Amazon Resource Name (ARN) of the associated service network. Only
   * VPC endpoints of type service network will be returned. resource-configuration-group-arn - The
   * Amazon Resource Name (ARN) of the resource config
   */
  filters?: Filter[];
  /** The maximum page size. */
  maxResults?: number;
  /** The pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEndpointAssociationsRequestSchema: Schema<ActionDescribeVpcEndpointAssociationsRequest> =
  s.object<ActionDescribeVpcEndpointAssociationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcEndpointAssociations"), "DescribeVpcEndpointAssociations"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      vpcEndpointIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        vpcEndpointIds: "VpcEndpointIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
