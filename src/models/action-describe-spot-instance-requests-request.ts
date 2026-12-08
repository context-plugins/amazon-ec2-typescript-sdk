import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeSpotInstanceRequestsRequest = {
  /** @default "DescribeSpotInstanceRequests" */
  action?: "DescribeSpotInstanceRequests";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the Spot Instance requests. */
  spotInstanceRequestIds?: string[];
  /**
   * The filters. availability-zone-group - The Availability Zone group. create-time - The time
   * stamp when the Spot Instance request was created. fault-code - The fault code related to the
   * request. fault-message - The fault message related to the request. instance-id - The ID of the
   * instance that fulfilled the request. launch-group - The Spot Instance launch group.
   * launch.block-device-mapping.delete-on-termination - Indicates whether the EBS volume is deleted
   * on instance termination. launch.block-device-mapping.device-name - The device name for the
   * volume in the block device mapping (for example, /
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeSpotInstanceRequestsRequestSchema: Schema<ActionDescribeSpotInstanceRequestsRequest> =
  s.object<ActionDescribeSpotInstanceRequestsRequest>(
    {
      action: s.defaulted(s.literal("DescribeSpotInstanceRequests"), "DescribeSpotInstanceRequests"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      spotInstanceRequestIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        spotInstanceRequestIds: "SpotInstanceRequestIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
