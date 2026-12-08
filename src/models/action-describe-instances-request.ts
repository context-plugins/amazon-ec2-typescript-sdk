import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstancesRequest = {
  /** @default "DescribeInstances" */
  action?: "DescribeInstances";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The instance IDs. Default: Describes all your instances. */
  instanceIds?: string[];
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
   * The filters. affinity - The affinity setting for an instance running on a Dedicated Host
   * (default | host). architecture - The instance architecture (i386 | x86_64 | arm64).
   * availability-zone - The Availability Zone of the instance. availability-zone-id - The ID of the
   * Availability Zone of the instance. block-device-mapping.attach-time - The attach time for an
   * EBS volume mapped to the instance, for example, 2022-09-15T17:15:20.000Z.
   * block-device-mapping.delete-on-termination - A Boolean that indicates whether the EBS volume is
   * deleted on instance termination. block-device-mapping.device-name -
   */
  filters?: Filter[];
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   * You cannot specify this parameter and the instance IDs parameter in the same request.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstancesRequestSchema: Schema<ActionDescribeInstancesRequest> =
  s.object<ActionDescribeInstancesRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstances"), "DescribeInstances"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        includeManagedResources: "IncludeManagedResources",
        dryRun: "DryRun",
        filters: "Filters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
