import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessScopePathSchema, type AccessScopePath } from "./access-scope-path.js";

export type NetworkInsightsAccessScopeContent = {
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /** The paths to match. */
  matchPaths?: AccessScopePath[];
  /** The paths to exclude. */
  excludePaths?: AccessScopePath[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInsightsAccessScopeContentSchema: Schema<NetworkInsightsAccessScopeContent> =
  s.object<NetworkInsightsAccessScopeContent>(
    {
      networkInsightsAccessScopeId: s.optional(s.string()),
      matchPaths: s.optional(s.array(s.lazy(() => accessScopePathSchema))),
      excludePaths: s.optional(s.array(s.lazy(() => accessScopePathSchema))),
      _keysMap: {
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        matchPaths: "MatchPaths",
        excludePaths: "ExcludePaths",
      },
    },
    { additionalProperties: s.json() },
  );
