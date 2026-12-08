import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessScopeAnalysisFindingSchema,
  type AccessScopeAnalysisFinding,
} from "./access-scope-analysis-finding.js";
import { analysisStatusSchema, type AnalysisStatus } from "./analysis-status.js";

export type GetNetworkInsightsAccessScopeAnalysisFindingsResult = {
  /** The ID of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisId?: string;
  /** The status of Network Access Scope Analysis. */
  analysisStatus?: AnalysisStatus;
  /** The findings associated with Network Access Scope Analysis. */
  analysisFindings?: AccessScopeAnalysisFinding[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkInsightsAccessScopeAnalysisFindingsResultSchema: Schema<GetNetworkInsightsAccessScopeAnalysisFindingsResult> =
  s.object<GetNetworkInsightsAccessScopeAnalysisFindingsResult>(
    {
      networkInsightsAccessScopeAnalysisId: s.optional(s.string()),
      analysisStatus: s.optional(s.lazy(() => analysisStatusSchema)),
      analysisFindings: s.optional(s.array(s.lazy(() => accessScopeAnalysisFindingSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsAccessScopeAnalysisId: "NetworkInsightsAccessScopeAnalysisId",
        analysisStatus: "AnalysisStatus",
        analysisFindings: "AnalysisFindings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
