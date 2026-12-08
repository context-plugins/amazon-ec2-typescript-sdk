import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trafficMirrorFilterSchema, type TrafficMirrorFilter } from "./traffic-mirror-filter.js";

export type DescribeTrafficMirrorFiltersResult = {
  /** Information about one or more Traffic Mirror filters. */
  trafficMirrorFilters?: TrafficMirrorFilter[];
  /**
   * The token to use to retrieve the next page of results. The value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficMirrorFiltersResultSchema: Schema<DescribeTrafficMirrorFiltersResult> =
  s.object<DescribeTrafficMirrorFiltersResult>(
    {
      trafficMirrorFilters: s.optional(s.array(s.lazy(() => trafficMirrorFilterSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trafficMirrorFilters: "TrafficMirrorFilters",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
