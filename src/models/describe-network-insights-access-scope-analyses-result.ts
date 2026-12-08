import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInsightsAccessScopeAnalysisSchema,
  type NetworkInsightsAccessScopeAnalysis,
} from "./network-insights-access-scope-analysis.js";

export type DescribeNetworkInsightsAccessScopeAnalysesResult = {
  /** The Network Access Scope analyses. */
  networkInsightsAccessScopeAnalyses?: NetworkInsightsAccessScopeAnalysis[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInsightsAccessScopeAnalysesResultSchema: Schema<DescribeNetworkInsightsAccessScopeAnalysesResult> =
  s.object<DescribeNetworkInsightsAccessScopeAnalysesResult>(
    {
      networkInsightsAccessScopeAnalyses: s.optional(
        s.array(s.lazy(() => networkInsightsAccessScopeAnalysisSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsAccessScopeAnalyses: "NetworkInsightsAccessScopeAnalyses",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
