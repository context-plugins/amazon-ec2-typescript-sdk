import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInsightsAccessScopeContentSchema,
  type NetworkInsightsAccessScopeContent,
} from "./network-insights-access-scope-content.js";
import {
  networkInsightsAccessScopeSchema,
  type NetworkInsightsAccessScope,
} from "./network-insights-access-scope.js";

export type CreateNetworkInsightsAccessScopeResult = {
  networkInsightsAccessScope?: NetworkInsightsAccessScope;
  networkInsightsAccessScopeContent?: NetworkInsightsAccessScopeContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNetworkInsightsAccessScopeResultSchema: Schema<CreateNetworkInsightsAccessScopeResult> =
  s.object<CreateNetworkInsightsAccessScopeResult>(
    {
      networkInsightsAccessScope: s.optional(s.lazy(() => networkInsightsAccessScopeSchema)),
      networkInsightsAccessScopeContent: s.optional(s.lazy(() => networkInsightsAccessScopeContentSchema)),
      _keysMap: {
        networkInsightsAccessScope: "NetworkInsightsAccessScope",
        networkInsightsAccessScopeContent: "NetworkInsightsAccessScopeContent",
      },
    },
    { additionalProperties: s.json() },
  );
