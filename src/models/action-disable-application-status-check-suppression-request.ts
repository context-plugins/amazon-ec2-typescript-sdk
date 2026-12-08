import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableApplicationStatusCheckSuppressionRequest = {
  /** @default "DisableApplicationStatusCheckSuppression" */
  action?: "DisableApplicationStatusCheckSuppression";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the instances for which to disable application status check suppression. */
  instanceIds?: string[];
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

export const actionDisableApplicationStatusCheckSuppressionRequestSchema: Schema<ActionDisableApplicationStatusCheckSuppressionRequest> =
  s.object<ActionDisableApplicationStatusCheckSuppressionRequest>(
    {
      action: s.defaulted(
        s.literal("DisableApplicationStatusCheckSuppression"),
        "DisableApplicationStatusCheckSuppression",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceIds: s.optional(s.array(s.string())),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
