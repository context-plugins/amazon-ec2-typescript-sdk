import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingsFoundSchema, type FindingsFound } from "./findings-found.js";
import {
  statusNetworkInsightsAccessScopeAnalysisSchema,
  type StatusNetworkInsightsAccessScopeAnalysis,
} from "./status-network-insights-access-scope-analysis.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkInsightsAccessScopeAnalysis = {
  /** The ID of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisId?: string;
  /** The Amazon Resource Name (ARN) of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisArn?: string;
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /** The status. */
  status?: StatusNetworkInsightsAccessScopeAnalysis;
  /** The status message. */
  statusMessage?: string;
  /** The warning message. */
  warningMessage?: string;
  /** The analysis start date. */
  startDate?: Date;
  /** The analysis end date. */
  endDate?: Date;
  /** Indicates whether there are findings. */
  findingsFound?: FindingsFound;
  /** The number of network interfaces analyzed. */
  analyzedEniCount?: number;
  /** The tags. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInsightsAccessScopeAnalysisSchema: Schema<NetworkInsightsAccessScopeAnalysis> =
  s.object<NetworkInsightsAccessScopeAnalysis>(
    {
      networkInsightsAccessScopeAnalysisId: s.optional(s.string()),
      networkInsightsAccessScopeAnalysisArn: s.optional(s.string()),
      networkInsightsAccessScopeId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusNetworkInsightsAccessScopeAnalysisSchema)),
      statusMessage: s.optional(s.string()),
      warningMessage: s.optional(s.string()),
      startDate: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      findingsFound: s.optional(s.lazy(() => findingsFoundSchema)),
      analyzedEniCount: s.optional(s.int()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        networkInsightsAccessScopeAnalysisId: "NetworkInsightsAccessScopeAnalysisId",
        networkInsightsAccessScopeAnalysisArn: "NetworkInsightsAccessScopeAnalysisArn",
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        status: "Status",
        statusMessage: "StatusMessage",
        warningMessage: "WarningMessage",
        startDate: "StartDate",
        endDate: "EndDate",
        findingsFound: "FindingsFound",
        analyzedEniCount: "AnalyzedEniCount",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
