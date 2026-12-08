import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableReachabilityAnalyzerOrganizationSharingRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableReachabilityAnalyzerOrganizationSharingRequestSchema: Schema<EnableReachabilityAnalyzerOrganizationSharingRequest> =
  s.object<EnableReachabilityAnalyzerOrganizationSharingRequest>(
    {
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
