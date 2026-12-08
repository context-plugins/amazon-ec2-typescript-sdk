import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableApplicationStatusCheckSuppressionRequest = {
  /** The IDs of the instances for which to suppress application status checks. */
  instanceIds?: string[];
  /**
   * The duration, in seconds, for which to suppress application status checks. If omitted, the
   * application status check is suppressed indefinitely until you call
   * DisableApplicationStatusCheckSuppression.
   */
  durationSeconds?: number;
  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no
   * more than one time. If you retry a request with the same token, the service ignores the request
   * but does not return an error. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableApplicationStatusCheckSuppressionRequestSchema: Schema<EnableApplicationStatusCheckSuppressionRequest> =
  s.object<EnableApplicationStatusCheckSuppressionRequest>(
    {
      instanceIds: s.optional(s.array(s.string())),
      durationSeconds: s.optional(s.int()),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        instanceIds: "InstanceIds",
        durationSeconds: "DurationSeconds",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
