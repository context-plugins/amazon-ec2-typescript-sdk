import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorSessionSchema, type TrafficMirrorSession } from "./traffic-mirror-session.js";

export type DescribeTrafficMirrorSessionsResult = {
  /**
   * Describes one or more Traffic Mirror sessions. By default, all Traffic Mirror sessions are
   * described. Alternatively, you can filter the results.
   */
  trafficMirrorSessions?: TrafficMirrorSession[];
  /**
   * The token to use to retrieve the next page of results. The value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficMirrorSessionsResultSchema: Schema<DescribeTrafficMirrorSessionsResult> =
  s.object<DescribeTrafficMirrorSessionsResult>(
    {
      trafficMirrorSessions: s.optional(s.array(s.lazy(() => trafficMirrorSessionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorSessions: "TrafficMirrorSessions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
