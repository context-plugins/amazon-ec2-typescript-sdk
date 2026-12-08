import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetConsoleScreenshotRequest = {
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the instance. */
  instanceId: string;
  /**
   * When set to true, acts as keystroke input and wakes up an instance that's in standby or "sleep"
   * mode.
   */
  wakeUp?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConsoleScreenshotRequestSchema: Schema<GetConsoleScreenshotRequest> =
  s.object<GetConsoleScreenshotRequest>(
    {
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      wakeUp: s.optional(s.boolean()),
      _keysMap: {
        dryRun: "DryRun",
        instanceId: "InstanceId",
        wakeUp: "WakeUp",
      },
    },
    { additionalProperties: s.json() },
  );
