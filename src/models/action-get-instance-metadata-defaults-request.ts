import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetInstanceMetadataDefaultsRequest = {
  /** @default "GetInstanceMetadataDefaults" */
  action?: "GetInstanceMetadataDefaults";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetInstanceMetadataDefaultsRequestSchema: Schema<ActionGetInstanceMetadataDefaultsRequest> =
  s.object<ActionGetInstanceMetadataDefaultsRequest>(
    {
      action: s.defaulted(s.literal("GetInstanceMetadataDefaults"), "GetInstanceMetadataDefaults"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
