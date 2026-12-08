import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetInstanceUefiDataRequest = {
  /** @default "GetInstanceUefiData" */
  action?: "GetInstanceUefiData";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance from which to retrieve the UEFI data. */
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

export const actionGetInstanceUefiDataRequestSchema: Schema<ActionGetInstanceUefiDataRequest> =
  s.object<ActionGetInstanceUefiDataRequest>(
    {
      action: s.defaulted(s.literal("GetInstanceUefiData"), "GetInstanceUefiData"),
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
