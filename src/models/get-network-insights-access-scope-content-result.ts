import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInsightsAccessScopeContentSchema,
  type NetworkInsightsAccessScopeContent,
} from "./network-insights-access-scope-content.js";

export type GetNetworkInsightsAccessScopeContentResult = {
  networkInsightsAccessScopeContent?: NetworkInsightsAccessScopeContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkInsightsAccessScopeContentResultSchema: Schema<GetNetworkInsightsAccessScopeContentResult> =
  s.object<GetNetworkInsightsAccessScopeContentResult>(
    {
      networkInsightsAccessScopeContent: s.optional(s.lazy(() => networkInsightsAccessScopeContentSchema)),
      _keysMap: {
        networkInsightsAccessScopeContent: "NetworkInsightsAccessScopeContent",
      },
    },
    { additionalProperties: s.json() },
  );
