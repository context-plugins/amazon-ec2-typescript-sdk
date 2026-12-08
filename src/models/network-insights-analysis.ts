import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alternatePathHintSchema, type AlternatePathHint } from "./alternate-path-hint.js";
import { explanationSchema, type Explanation } from "./explanation.js";
import { pathComponentSchema, type PathComponent } from "./path-component.js";
import {
  statusNetworkInsightsAnalysisSchema,
  type StatusNetworkInsightsAnalysis,
} from "./status-network-insights-analysis.js";
import { tagSchema, type Tag } from "./tag.js";

export type NetworkInsightsAnalysis = {
  /** The ID of the network insights analysis. */
  networkInsightsAnalysisId?: string;
  /** The Amazon Resource Name (ARN) of the network insights analysis. */
  networkInsightsAnalysisArn?: string;
  /** The ID of the path. */
  networkInsightsPathId?: string;
  /** The member accounts that contain resources that the path can traverse. */
  additionalAccounts?: string[];
  /** The Amazon Resource Names (ARN) of the resources that the path must traverse. */
  filterInArns?: string[];
  /** The Amazon Resource Names (ARN) of the resources that the path must ignore. */
  filterOutArns?: string[];
  /** The time the analysis started. */
  startDate?: Date;
  /** The status of the network insights analysis. */
  status?: StatusNetworkInsightsAnalysis;
  /** The status message, if the status is failed. */
  statusMessage?: string;
  /** The warning message. */
  warningMessage?: string;
  /** Indicates whether the destination is reachable from the source. */
  networkPathFound?: boolean;
  /** The components in the path from source to destination. */
  forwardPathComponents?: PathComponent[];
  /** The components in the path from destination to source. */
  returnPathComponents?: PathComponent[];
  /** The explanations. For more information, see Reachability Analyzer explanation codes. */
  explanations?: Explanation[];
  /** Potential intermediate components. */
  alternatePathHints?: AlternatePathHint[];
  /** Potential intermediate accounts. */
  suggestedAccounts?: string[];
  /** The tags. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInsightsAnalysisSchema: Schema<NetworkInsightsAnalysis> =
  s.object<NetworkInsightsAnalysis>(
    {
      networkInsightsAnalysisId: s.optional(s.string()),
      networkInsightsAnalysisArn: s.optional(s.string()),
      networkInsightsPathId: s.optional(s.string()),
      additionalAccounts: s.optional(s.array(s.string())),
      filterInArns: s.optional(s.array(s.string())),
      filterOutArns: s.optional(s.array(s.string())),
      startDate: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusNetworkInsightsAnalysisSchema)),
      statusMessage: s.optional(s.string()),
      warningMessage: s.optional(s.string()),
      networkPathFound: s.optional(s.boolean()),
      forwardPathComponents: s.optional(s.array(s.lazy(() => pathComponentSchema))),
      returnPathComponents: s.optional(s.array(s.lazy(() => pathComponentSchema))),
      explanations: s.optional(s.array(s.lazy(() => explanationSchema))),
      alternatePathHints: s.optional(s.array(s.lazy(() => alternatePathHintSchema))),
      suggestedAccounts: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        networkInsightsAnalysisId: "NetworkInsightsAnalysisId",
        networkInsightsAnalysisArn: "NetworkInsightsAnalysisArn",
        networkInsightsPathId: "NetworkInsightsPathId",
        additionalAccounts: "AdditionalAccounts",
        filterInArns: "FilterInArns",
        filterOutArns: "FilterOutArns",
        startDate: "StartDate",
        status: "Status",
        statusMessage: "StatusMessage",
        warningMessage: "WarningMessage",
        networkPathFound: "NetworkPathFound",
        forwardPathComponents: "ForwardPathComponents",
        returnPathComponents: "ReturnPathComponents",
        explanations: "Explanations",
        alternatePathHints: "AlternatePathHints",
        suggestedAccounts: "SuggestedAccounts",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
