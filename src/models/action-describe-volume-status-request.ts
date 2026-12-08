import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeVolumeStatusRequest = {
  /** @default "DescribeVolumeStatus" */
  action?: "DescribeVolumeStatus";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /** The IDs of the volumes. Default: Describes all your volumes. */
  volumeIds?: string[];
  /**
   * Indicates whether to include managed resources in the output. If this parameter is set to true,
   * the output includes resources that are managed by Amazon Web Services services, even if managed
   * resource visibility is set to hidden.
   */
  includeManagedResources?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * The filters. action.code - The action code for the event (for example, enable-volume-io).
   * action.description - A description of the action. action.event-id - The event ID associated
   * with the action. availability-zone - The Availability Zone of the instance. event.description -
   * A description of the event. event.event-id - The event ID. event.event-type - The event type
   * (for io-enabled: passed | failed; for io-performance: io-performance:degraded |
   * io-performance:severely-degraded | io-performance:stalled). event.not-after - The latest end
   * time for the event. event.not-before - The earliest star
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeVolumeStatusRequestSchema: Schema<ActionDescribeVolumeStatusRequest> =
  s.object<ActionDescribeVolumeStatusRequest>(
    {
      action: s.defaulted(s.literal("DescribeVolumeStatus"), "DescribeVolumeStatus"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      volumeIds: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        volumeIds: "VolumeIds",
        includeManagedResources: "IncludeManagedResources",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
