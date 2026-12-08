import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelConversionRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the conversion task. */
  conversionTaskId: string;
  /** The reason for canceling the conversion task. */
  reasonMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelConversionRequestSchema: Schema<CancelConversionRequest> =
  s.object<CancelConversionRequest>(
    {
      dryRun: s.optional(s.boolean()),
      conversionTaskId: s.string(),
      reasonMessage: s.optional(s.string()),
      _keysMap: {
        dryRun: "DryRun",
        conversionTaskId: "ConversionTaskId",
        reasonMessage: "ReasonMessage",
      },
    },
    { additionalProperties: s.json() },
  );
