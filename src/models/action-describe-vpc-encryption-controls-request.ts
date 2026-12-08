import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVpcEncryptionControlsRequest = {
  /** @default "DescribeVpcEncryptionControls" */
  action?: "DescribeVpcEncryptionControls";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The filters to apply to the request. */
  filters?: Filter[];
  /** The IDs of the VPC Encryption Control configurations to describe. */
  vpcEncryptionControlIds?: string[];
  /** The IDs of the VPCs to describe encryption control configurations for. */
  vpcIds?: string[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVpcEncryptionControlsRequestSchema: Schema<ActionDescribeVpcEncryptionControlsRequest> =
  s.object<ActionDescribeVpcEncryptionControlsRequest>(
    {
      action: s.defaulted(s.literal("DescribeVpcEncryptionControls"), "DescribeVpcEncryptionControls"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      vpcEncryptionControlIds: s.optional(s.array(s.string())),
      vpcIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        vpcEncryptionControlIds: "VpcEncryptionControlIds",
        vpcIds: "VpcIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
