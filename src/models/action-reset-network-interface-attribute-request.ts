import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionResetNetworkInterfaceAttributeRequest = {
  /** @default "ResetNetworkInterfaceAttribute" */
  action?: "ResetNetworkInterfaceAttribute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network interface. */
  networkInterfaceId: string;
  /** The source/destination checking attribute. Resets the value to true. */
  sourceDestCheck?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetNetworkInterfaceAttributeRequestSchema: Schema<ActionResetNetworkInterfaceAttributeRequest> =
  s.object<ActionResetNetworkInterfaceAttributeRequest>(
    {
      action: s.defaulted(s.literal("ResetNetworkInterfaceAttribute"), "ResetNetworkInterfaceAttribute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      networkInterfaceId: s.string(),
      sourceDestCheck: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        networkInterfaceId: "NetworkInterfaceId",
        sourceDestCheck: "SourceDestCheck",
      },
    },
    { additionalProperties: s.json() },
  );
