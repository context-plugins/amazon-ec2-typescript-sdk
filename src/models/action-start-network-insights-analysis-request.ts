import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionStartNetworkInsightsAnalysisRequest = {
  /** @default "StartNetworkInsightsAnalysis" */
  action?: "StartNetworkInsightsAnalysis";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the path. */
  networkInsightsPathId: string;
  /** The member accounts that contain resources that the path can traverse. */
  additionalAccounts?: string[];
  /** The Amazon Resource Names (ARN) of the resources that the path must traverse. */
  filterInArns?: string[];
  /** The Amazon Resource Names (ARN) of the resources that the path will ignore. */
  filterOutArns?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The tags to apply. */
  tagSpecifications?: TagSpecification[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStartNetworkInsightsAnalysisRequestSchema: Schema<ActionStartNetworkInsightsAnalysisRequest> =
  s.object<ActionStartNetworkInsightsAnalysisRequest>(
    {
      action: s.defaulted(s.literal("StartNetworkInsightsAnalysis"), "StartNetworkInsightsAnalysis"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsPathId: s.string(),
      additionalAccounts: s.optional(s.array(s.string())),
      filterInArns: s.optional(s.array(s.string())),
      filterOutArns: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsPathId: "NetworkInsightsPathId",
        additionalAccounts: "AdditionalAccounts",
        filterInArns: "FilterInArns",
        filterOutArns: "FilterOutArns",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
