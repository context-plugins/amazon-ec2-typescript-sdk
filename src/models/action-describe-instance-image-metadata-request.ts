import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceImageMetadataRequest = {
  /** @default "DescribeInstanceImageMetadata" */
  action?: "DescribeInstanceImageMetadata";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The filters. availability-zone - The name of the Availability Zone (for example, us-west-2a) or
   * Local Zone (for example, us-west-2-lax-1b) of the instance. instance-id - The ID of the
   * instance. image-allowed - A Boolean that indicates whether the image meets the criteria
   * specified for Allowed AMIs. instance-state-name - The state of the instance (pending | running
   * | shutting-down | terminated | stopping | stopped). instance-type - The type of instance (for
   * example, t3.micro). launch-time - The time when the instance was launched, in the ISO 8601
   * format in the UTC time zone (YYYY-MM-DDThh:mm:ss
   */
  filters?: Filter[];
  /**
   * The instance IDs. If you don't specify an instance ID or filters, the output includes
   * information for all instances.
   */
  instanceIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * Default: 1000
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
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

export const actionDescribeInstanceImageMetadataRequestSchema: Schema<ActionDescribeInstanceImageMetadataRequest> =
  s.object<ActionDescribeInstanceImageMetadataRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceImageMetadata"), "DescribeInstanceImageMetadata"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      instanceIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filters: "Filters",
        instanceIds: "InstanceIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
