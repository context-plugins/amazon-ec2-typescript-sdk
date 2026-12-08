import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRestoreAddressToClassicRequest = {
  /** @default "RestoreAddressToClassic" */
  action?: "RestoreAddressToClassic";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The Elastic IP address. */
  publicIp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRestoreAddressToClassicRequestSchema: Schema<ActionRestoreAddressToClassicRequest> =
  s.object<ActionRestoreAddressToClassicRequest>(
    {
      action: s.defaulted(s.literal("RestoreAddressToClassic"), "RestoreAddressToClassic"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      publicIp: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        publicIp: "PublicIp",
      },
    },
    { additionalProperties: s.json() },
  );
