import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceStatusRequest = {
  /** @default "DescribeInstanceStatus" */
  action?: "DescribeInstanceStatus";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The instance IDs. Default: Describes all your instances. Constraints: Maximum 100 explicitly
   * specified instance IDs.
   */
  instanceIds?: string[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * You cannot specify this parameter and the instance IDs parameter in the same request.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. availability-zone - The Availability Zone of the instance. availability-zone-id -
   * The ID of the Availability Zone of the instance. event.code - The code for the scheduled event
   * (instance-reboot | system-reboot | system-maintenance | instance-retirement | instance-stop).
   * event.description - A description of the event. event.instance-event-id - The ID of the event
   * whose date and time you are modifying. event.not-after - The latest end time for the scheduled
   * event (for example, 2014-09-15T17:15:20.000Z). event.not-before - The earliest start time for
   * the scheduled event (for example,
   */
  filters?: Filter[];
  /**
   * When true, includes the health status for all instances. When false, includes the health status
   * for running instances only. Default: false
   */
  includeAllInstances?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceStatusRequestSchema: Schema<ActionDescribeInstanceStatusRequest> =
  s.object<ActionDescribeInstanceStatusRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceStatus"), "DescribeInstanceStatus"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      includeManagedResources: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      includeAllInstances: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        includeManagedResources: "IncludeManagedResources",
        dryRun: "DryRun",
        filters: "Filters",
        includeAllInstances: "IncludeAllInstances",
      },
    },
    { additionalProperties: s.json() },
  );
