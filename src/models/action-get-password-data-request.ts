import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetPasswordDataRequest = {
  /** @default "GetPasswordData" */
  action?: "GetPasswordData";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Windows instance. */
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

export const actionGetPasswordDataRequestSchema: Schema<ActionGetPasswordDataRequest> =
  s.object<ActionGetPasswordDataRequest>(
    {
      action: s.defaulted(s.literal("GetPasswordData"), "GetPasswordData"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
