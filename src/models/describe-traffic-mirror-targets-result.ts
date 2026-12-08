import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorTargetSchema, type TrafficMirrorTarget } from "./traffic-mirror-target.js";

export type DescribeTrafficMirrorTargetsResult = {
  /** Information about one or more Traffic Mirror targets. */
  trafficMirrorTargets?: TrafficMirrorTarget[];
  /**
   * The token to use to retrieve the next page of results. The value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficMirrorTargetsResultSchema: Schema<DescribeTrafficMirrorTargetsResult> =
  s.object<DescribeTrafficMirrorTargetsResult>(
    {
      trafficMirrorTargets: s.optional(s.array(s.lazy(() => trafficMirrorTargetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorTargets: "TrafficMirrorTargets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
