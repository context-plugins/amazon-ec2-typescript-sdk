import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pathComponentSchema, type PathComponent } from "./path-component.js";

export type AccessScopeAnalysisFinding = {
  /** The ID of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisId?: string;
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /** The ID of the finding. */
  findingId?: string;
  /** The finding components. */
  findingComponents?: PathComponent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessScopeAnalysisFindingSchema: Schema<AccessScopeAnalysisFinding> =
  s.object<AccessScopeAnalysisFinding>(
    {
      networkInsightsAccessScopeAnalysisId: s.optional(s.string()),
      networkInsightsAccessScopeId: s.optional(s.string()),
      findingId: s.optional(s.string()),
      findingComponents: s.optional(s.array(s.lazy(() => pathComponentSchema))),
      _keysMap: {
        networkInsightsAccessScopeAnalysisId: "NetworkInsightsAccessScopeAnalysisId",
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        findingId: "FindingId",
        findingComponents: "FindingComponents",
      },
    },
    { additionalProperties: s.json() },
  );
