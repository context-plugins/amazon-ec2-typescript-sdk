import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetConsoleOutputRequest = {
  /** @default "GetConsoleOutput" */
  action?: "GetConsoleOutput";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance. */
  instanceId: string;
  /**
   * When enabled, retrieves the latest console output for the instance. Default: disabled (false)
   */
  latest?: boolean;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetConsoleOutputRequestSchema: Schema<ActionGetConsoleOutputRequest> =
  s.object<ActionGetConsoleOutputRequest>(
    {
      action: s.defaulted(s.literal("GetConsoleOutput"), "GetConsoleOutput"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      latest: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        latest: "Latest",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
