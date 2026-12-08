import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetNetworkInsightsAccessScopeContentRequest = {
  /** @default "GetNetworkInsightsAccessScopeContent" */
  action?: "GetNetworkInsightsAccessScopeContent";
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetNetworkInsightsAccessScopeContentRequestSchema: Schema<ActionGetNetworkInsightsAccessScopeContentRequest> =
  s.object<ActionGetNetworkInsightsAccessScopeContentRequest>(
    {
      action: s.defaulted(
        s.literal("GetNetworkInsightsAccessScopeContent"),
        "GetNetworkInsightsAccessScopeContent",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsAccessScopeId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
