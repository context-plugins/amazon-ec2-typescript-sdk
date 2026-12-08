import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInsightsPathSchema, type NetworkInsightsPath } from "./network-insights-path.js";

export type DescribeNetworkInsightsPathsResult = {
  /** Information about the paths. */
  networkInsightsPaths?: NetworkInsightsPath[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInsightsPathsResultSchema: Schema<DescribeNetworkInsightsPathsResult> =
  s.object<DescribeNetworkInsightsPathsResult>(
    {
      networkInsightsPaths: s.optional(s.array(s.lazy(() => networkInsightsPathSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsPaths: "NetworkInsightsPaths",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
