import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInsightsAccessScopeResult = {
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInsightsAccessScopeResultSchema: Schema<DeleteNetworkInsightsAccessScopeResult> =
  s.object<DeleteNetworkInsightsAccessScopeResult>(
    {
      networkInsightsAccessScopeId: s.optional(s.string()),
      _keysMap: {
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
      },
    },
    { additionalProperties: s.json() },
  );
