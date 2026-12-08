import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateCapacityManagerMonitoredTagKeysRequest = {
  /** @default "UpdateCapacityManagerMonitoredTagKeys" */
  action?: "UpdateCapacityManagerMonitoredTagKeys";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The tag keys to activate for monitoring. Once activated, these tag keys will be included as
   * dimensions in capacity metric data.
   */
  activateTagKeys?: string[];
  /**
   * The tag keys to deactivate. Deactivated tag keys will no longer be included as dimensions in
   * capacity metric data.
   */
  deactivateTagKeys?: string[];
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

export const actionUpdateCapacityManagerMonitoredTagKeysRequestSchema: Schema<ActionUpdateCapacityManagerMonitoredTagKeysRequest> =
  s.object<ActionUpdateCapacityManagerMonitoredTagKeysRequest>(
    {
      action: s.defaulted(
        s.literal("UpdateCapacityManagerMonitoredTagKeys"),
        "UpdateCapacityManagerMonitoredTagKeys",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      activateTagKeys: s.optional(s.array(s.string())),
      deactivateTagKeys: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        activateTagKeys: "ActivateTagKeys",
        deactivateTagKeys: "DeactivateTagKeys",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
