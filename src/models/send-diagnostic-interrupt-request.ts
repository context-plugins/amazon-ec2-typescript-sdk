import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendDiagnosticInterruptRequest = {
  /** The ID of the instance. */
  instanceId: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendDiagnosticInterruptRequestSchema: Schema<SendDiagnosticInterruptRequest> =
  s.object<SendDiagnosticInterruptRequest>(
    {
      instanceId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceId: "InstanceId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
