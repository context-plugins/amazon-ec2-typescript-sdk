import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInsightsAnalysisSchema, type NetworkInsightsAnalysis } from "./network-insights-analysis.js";

export type DescribeNetworkInsightsAnalysesResult = {
  /** Information about the network insights analyses. */
  networkInsightsAnalyses?: NetworkInsightsAnalysis[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInsightsAnalysesResultSchema: Schema<DescribeNetworkInsightsAnalysesResult> =
  s.object<DescribeNetworkInsightsAnalysesResult>(
    {
      networkInsightsAnalyses: s.optional(s.array(s.lazy(() => networkInsightsAnalysisSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsAnalyses: "NetworkInsightsAnalyses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
