import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTrafficMirrorSessionsRequest = {
  /** @default "DescribeTrafficMirrorSessions" */
  action?: "DescribeTrafficMirrorSessions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Traffic Mirror session. */
  trafficMirrorSessionIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters. The possible values are: description: The Traffic Mirror session
   * description. network-interface-id: The ID of the Traffic Mirror session network interface.
   * owner-id: The ID of the account that owns the Traffic Mirror session. packet-length: The
   * assigned number of packets to mirror. session-number: The assigned session number.
   * traffic-mirror-filter-id: The ID of the Traffic Mirror filter. traffic-mirror-session-id: The
   * ID of the Traffic Mirror session. traffic-mirror-target-id: The ID of the Traffic Mirror
   * target. virtual-network-id: The virtual network ID of the Traffic Mi
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTrafficMirrorSessionsRequestSchema: Schema<ActionDescribeTrafficMirrorSessionsRequest> =
  s.object<ActionDescribeTrafficMirrorSessionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeTrafficMirrorSessions"), "DescribeTrafficMirrorSessions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorSessionIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorSessionIds: "TrafficMirrorSessionIds",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
