import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeInstanceEventWindowsRequest = {
  /** @default "DescribeInstanceEventWindows" */
  action?: "DescribeInstanceEventWindows";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the event windows. */
  instanceEventWindowIds?: string[];
  /**
   * One or more filters. dedicated-host-id - The event windows associated with the specified
   * Dedicated Host ID. event-window-name - The event windows associated with the specified names.
   * instance-id - The event windows associated with the specified instance ID. instance-tag - The
   * event windows associated with the specified tag and value. instance-tag-key - The event windows
   * associated with the specified tag key, regardless of the value. instance-tag-value - The event
   * windows associated with the specified tag value, regardless of the key. tag: - The key/value
   * combination of a tag assigned to the ev
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value. This value can be between 20 and 500. You
   * cannot specify this parameter and the event window IDs parameter in the same call.
   */
  maxResults?: number;
  /** The token to request the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeInstanceEventWindowsRequestSchema: Schema<ActionDescribeInstanceEventWindowsRequest> =
  s.object<ActionDescribeInstanceEventWindowsRequest>(
    {
      action: s.defaulted(s.literal("DescribeInstanceEventWindows"), "DescribeInstanceEventWindows"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceEventWindowIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceEventWindowIds: "InstanceEventWindowIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
