import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableCapacityManagerRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableCapacityManagerRequestSchema: Schema<DisableCapacityManagerRequest> =
  s.object<DisableCapacityManagerRequest>(
    {
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
