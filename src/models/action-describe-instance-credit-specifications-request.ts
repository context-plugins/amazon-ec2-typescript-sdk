import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceCreditSpecificationsRequest = {
  /** @default "DescribeInstanceCreditSpecifications" */
  action?: "DescribeInstanceCreditSpecifications";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The filters. instance-id - The ID of the instance. */
  filters?: Filter[];
  /**
   * The instance IDs. Default: Describes all your instances. Constraints: Maximum 1000 explicitly
   * specified instance IDs.
   */
  instanceIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * You cannot specify this parameter and the instance IDs parameter in the same call.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceCreditSpecificationsRequestSchema: Schema<ActionDescribeInstanceCreditSpecificationsRequest> =
  s.object<ActionDescribeInstanceCreditSpecificationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeInstanceCreditSpecifications"),
        "DescribeInstanceCreditSpecifications",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      instanceIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        instanceIds: "InstanceIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
