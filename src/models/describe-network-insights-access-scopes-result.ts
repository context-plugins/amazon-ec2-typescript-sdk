import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInsightsAccessScopeSchema,
  type NetworkInsightsAccessScope,
} from "./network-insights-access-scope.js";

export type DescribeNetworkInsightsAccessScopesResult = {
  /** The Network Access Scopes. */
  networkInsightsAccessScopes?: NetworkInsightsAccessScope[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInsightsAccessScopesResultSchema: Schema<DescribeNetworkInsightsAccessScopesResult> =
  s.object<DescribeNetworkInsightsAccessScopesResult>(
    {
      networkInsightsAccessScopes: s.optional(s.array(s.lazy(() => networkInsightsAccessScopeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsAccessScopes: "NetworkInsightsAccessScopes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
