import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTrafficMirrorFilterRulesRequest = {
  /** @default "DescribeTrafficMirrorFilterRules" */
  action?: "DescribeTrafficMirrorFilterRules";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** Traffic filter rule IDs. */
  trafficMirrorFilterRuleIds?: string[];
  /** Traffic filter ID. */
  trafficMirrorFilterId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Traffic mirror filters. traffic-mirror-filter-rule-id: The ID of the Traffic Mirror rule.
   * traffic-mirror-filter-id: The ID of the filter that this rule is associated with. rule-number:
   * The number of the Traffic Mirror rule. rule-action: The action taken on the filtered traffic.
   * Possible actions are accept and reject. traffic-direction: The traffic direction. Possible
   * directions are ingress and egress. protocol: The protocol, for example UDP, assigned to the
   * Traffic Mirror rule. source-cidr-block: The source CIDR block assigned to the Traffic Mirror
   * rule. destination-cidr-block: The destination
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

export const actionDescribeTrafficMirrorFilterRulesRequestSchema: Schema<ActionDescribeTrafficMirrorFilterRulesRequest> =
  s.object<ActionDescribeTrafficMirrorFilterRulesRequest>(
    {
      action: s.defaulted(s.literal("DescribeTrafficMirrorFilterRules"), "DescribeTrafficMirrorFilterRules"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      trafficMirrorFilterRuleIds: s.optional(s.array(s.string())),
      trafficMirrorFilterId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trafficMirrorFilterRuleIds: "TrafficMirrorFilterRuleIds",
        trafficMirrorFilterId: "TrafficMirrorFilterId",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
