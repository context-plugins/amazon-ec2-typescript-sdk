import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionStartNetworkInsightsAccessScopeAnalysisRequest = {
  /** @default "StartNetworkInsightsAccessScopeAnalysis" */
  action?: "StartNetworkInsightsAccessScopeAnalysis";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId: string;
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

export const actionStartNetworkInsightsAccessScopeAnalysisRequestSchema: Schema<ActionStartNetworkInsightsAccessScopeAnalysisRequest> =
  s.object<ActionStartNetworkInsightsAccessScopeAnalysisRequest>(
    {
      action: s.defaulted(
        s.literal("StartNetworkInsightsAccessScopeAnalysis"),
        "StartNetworkInsightsAccessScopeAnalysis",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsAccessScopeId: s.string(),
      dryRun: s.optional(s.boolean()),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      clientToken: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        dryRun: "DryRun",
        tagSpecifications: "TagSpecifications",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
