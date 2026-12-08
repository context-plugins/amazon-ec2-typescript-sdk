import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConsoleOutputRequest = {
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

export const getConsoleOutputRequestSchema: Schema<GetConsoleOutputRequest> =
  s.object<GetConsoleOutputRequest>(
    {
      instanceId: s.string(),
      latest: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceId: "InstanceId",
        latest: "Latest",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
