import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessScopePathRequestSchema, type AccessScopePathRequest } from "./access-scope-path-request.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionCreateNetworkInsightsAccessScopeRequest = {
  /** @default "CreateNetworkInsightsAccessScope" */
  action?: "CreateNetworkInsightsAccessScope";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The paths to match. */
  matchPaths?: AccessScopePathRequest[];
  /** The paths to exclude. */
  excludePaths?: AccessScopePathRequest[];
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * For more information, see How to ensure idempotency.
   */
  clientToken: string;
  /** The tags to apply. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateNetworkInsightsAccessScopeRequestSchema: Schema<ActionCreateNetworkInsightsAccessScopeRequest> =
  s.object<ActionCreateNetworkInsightsAccessScopeRequest>(
    {
      action: s.defaulted(s.literal("CreateNetworkInsightsAccessScope"), "CreateNetworkInsightsAccessScope"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      matchPaths: s.optional(s.array(s.lazy(() => accessScopePathRequestSchema))),
      excludePaths: s.optional(s.array(s.lazy(() => accessScopePathRequestSchema))),
      clientToken: s.string(),
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        matchPaths: "MatchPaths",
        excludePaths: "ExcludePaths",
        clientToken: "ClientToken",
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
