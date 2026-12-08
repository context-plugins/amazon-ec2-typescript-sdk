import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteFlowLogsRequest = {
  /** @default "DeleteFlowLogs" */
  action?: "DeleteFlowLogs";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** One or more flow log IDs. Constraint: Maximum of 1000 flow log IDs. */
  flowLogIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteFlowLogsRequestSchema: Schema<ActionDeleteFlowLogsRequest> =
  s.object<ActionDeleteFlowLogsRequest>(
    {
      action: s.defaulted(s.literal("DeleteFlowLogs"), "DeleteFlowLogs"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      flowLogIds: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        flowLogIds: "FlowLogIds",
      },
    },
    { additionalProperties: s.json() },
  );
